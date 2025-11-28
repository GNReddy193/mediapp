const express = require('express');
const router = express.Router();
const PushSubscription = require('../models/PushSubscription');
const NotificationService = require('../services/notificationService');
const { protect } = require('../middleware/auth');

// @route   POST /api/notifications/subscribe
// @desc    Subscribe to push notifications
// @access  Private
router.post('/subscribe', protect, async (req, res) => {
  try {
    const { endpoint, keys, deviceInfo } = req.body;

    // Check if subscription already exists
    let subscription = await PushSubscription.findOne({ endpoint });

    if (subscription) {
      // Update existing subscription
      subscription.user = req.user.id;
      subscription.keys = keys;
      subscription.deviceInfo = deviceInfo;
      subscription.isActive = true;
      await subscription.save();
    } else {
      // Create new subscription
      subscription = await PushSubscription.create({
        user: req.user.id,
        endpoint,
        keys,
        deviceInfo
      });
    }

    res.status(201).json({
      success: true,
      message: 'Successfully subscribed to push notifications',
      data: subscription
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   DELETE /api/notifications/unsubscribe
// @desc    Unsubscribe from push notifications
// @access  Private
router.delete('/unsubscribe', protect, async (req, res) => {
  try {
    const { endpoint } = req.body;

    const subscription = await PushSubscription.findOne({ endpoint, user: req.user.id });

    if (!subscription) {
      return res.status(404).json({
        success: false,
        message: 'Subscription not found'
      });
    }

    subscription.isActive = false;
    await subscription.save();

    res.json({
      success: true,
      message: 'Successfully unsubscribed from push notifications'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   POST /api/notifications/test
// @desc    Send test notification
// @access  Private
router.post('/test', protect, async (req, res) => {
  try {
    const subscriptions = await PushSubscription.find({
      user: req.user.id,
      isActive: true
    });

    if (subscriptions.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'No active subscriptions found'
      });
    }

    const payload = {
      title: 'Test Notification',
      body: 'This is a test notification from MediBuddy!',
      icon: '/logo192.png'
    };

    const results = await NotificationService.sendBulkNotifications(
      subscriptions.map(sub => ({ endpoint: sub.endpoint, keys: sub.keys })),
      payload
    );

    res.json({
      success: true,
      message: 'Test notification sent',
      data: results
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   GET /api/notifications/subscriptions
// @desc    Get all active subscriptions for user
// @access  Private
router.get('/subscriptions', protect, async (req, res) => {
  try {
    const subscriptions = await PushSubscription.find({
      user: req.user.id,
      isActive: true
    });

    res.json({
      success: true,
      count: subscriptions.length,
      data: subscriptions
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;
