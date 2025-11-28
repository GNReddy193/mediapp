const express = require('express');
const router = express.Router();
const crypto = require('crypto');
const CaregiverInvite = require('../models/CaregiverInvite');
const User = require('../models/User');
const { protect } = require('../middleware/auth');
const { sendInviteEmail } = require('../utils/email');

// @route   POST /api/caregivers/invite
// @desc    Send caregiver invitation
// @access  Private
router.post('/invite', protect, async (req, res) => {
  try {
    const { caregiverEmail, caregiverName, caregiverPhone } = req.body;

    // Generate unique invite token
    const inviteToken = crypto.randomBytes(32).toString('hex');

    // Create invite
    const invite = await CaregiverInvite.create({
      patient: req.user.id,
      caregiverEmail,
      caregiverName,
      caregiverPhone,
      inviteToken
    });

    // Send email (if email service is configured)
    try {
      await sendInviteEmail({
        to: caregiverEmail,
        patientName: req.user.name,
        inviteToken
      });
    } catch (emailError) {
      console.error('Email sending failed:', emailError.message);
      // Continue even if email fails
    }

    res.status(201).json({
      success: true,
      message: 'Invitation sent successfully',
      data: invite
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   GET /api/caregivers/invites
// @desc    Get all pending invites
// @access  Private
router.get('/invites', protect, async (req, res) => {
  try {
    const invites = await CaregiverInvite.find({
      patient: req.user.id,
      status: 'pending',
      expiresAt: { $gt: new Date() }
    }).sort({ createdAt: -1 });

    res.json({
      success: true,
      count: invites.length,
      data: invites
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   POST /api/caregivers/invites/:id/resend
// @desc    Resend invitation
// @access  Private
router.post('/invites/:id/resend', protect, async (req, res) => {
  try {
    const invite = await CaregiverInvite.findById(req.params.id);

    if (!invite) {
      return res.status(404).json({
        success: false,
        message: 'Invite not found'
      });
    }

    if (invite.patient.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized'
      });
    }

    // Extend expiration
    invite.expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
    await invite.save();

    // Resend email
    try {
      await sendInviteEmail({
        to: invite.caregiverEmail,
        patientName: req.user.name,
        inviteToken: invite.inviteToken
      });
    } catch (emailError) {
      console.error('Email sending failed:', emailError.message);
    }

    res.json({
      success: true,
      message: 'Invitation resent successfully',
      data: invite
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   DELETE /api/caregivers/invites/:id
// @desc    Cancel invitation
// @access  Private
router.delete('/invites/:id', protect, async (req, res) => {
  try {
    const invite = await CaregiverInvite.findById(req.params.id);

    if (!invite) {
      return res.status(404).json({
        success: false,
        message: 'Invite not found'
      });
    }

    if (invite.patient.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized'
      });
    }

    invite.status = 'cancelled';
    await invite.save();

    res.json({
      success: true,
      message: 'Invitation cancelled successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   GET /api/caregivers
// @desc    Get all caregivers for logged-in user
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user.id)
      .populate('caregivers', 'name email phone profilePicture');

    res.json({
      success: true,
      count: user.caregivers.length,
      data: user.caregivers
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;
