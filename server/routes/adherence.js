const express = require('express');
const router = express.Router();
const AdherenceRecord = require('../models/AdherenceRecord');
const User = require('../models/User');
const { protect } = require('../middleware/auth');
const { sendMissedDoseAlert, sendMissedDoseSMS } = require('../utils/email');

// @route   GET /api/adherence
// @desc    Get adherence history for logged-in user
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    const { startDate, endDate, status } = req.query;
    
    let query = { user: req.user.id };
    
    if (startDate || endDate) {
      query.takenTime = {};
      if (startDate) query.takenTime.$gte = new Date(startDate);
      if (endDate) query.takenTime.$lte = new Date(endDate);
    }
    
    if (status) {
      query.status = status;
    }

    const records = await AdherenceRecord.find(query)
      .populate('medicine', 'name dosage')
      .sort({ takenTime: -1 });

    // Calculate statistics
    const totalDoses = records.length;
    const takenCount = records.filter(r => r.status === 'taken').length;
    const missedCount = records.filter(r => r.status === 'missed').length;
    const delayedCount = records.filter(r => r.status === 'delayed').length;
    const adherenceRate = totalDoses > 0 ? Math.round(((takenCount + delayedCount) / totalDoses) * 100) : 0;

    res.json({
      success: true,
      count: records.length,
      statistics: {
        totalDoses,
        takenCount,
        missedCount,
        delayedCount,
        adherenceRate,
        onTimeRate: totalDoses > 0 ? Math.round((takenCount / totalDoses) * 100) : 0
      },
      data: records
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   POST /api/adherence
// @desc    Record medicine adherence (taken/missed/delayed)
// @access  Private
router.post('/', protect, async (req, res) => {
  try {
    const record = await AdherenceRecord.create({
      ...req.body,
      user: req.user.id
    });

    const populatedRecord = await AdherenceRecord.findById(record._id)
      .populate('medicine', 'name dosage');

    // If dose was missed, notify caregivers
    if (record.status === 'missed') {
      try {
        // Get patient info with caregivers
        const patient = await User.findById(req.user.id).populate('caregivers', 'email name phone');
        
        if (patient && patient.caregivers && patient.caregivers.length > 0) {
          const notificationPromises = [];

          // Send email and SMS to all caregivers
          patient.caregivers.forEach(caregiver => {
            // Send email
            notificationPromises.push(
              sendMissedDoseAlert({
                caregiverEmail: caregiver.email,
                patientName: patient.name,
                medicineName: req.body.medicineName,
                scheduledTime: req.body.scheduledTime
              }).catch(err => {
                console.error(`Failed to send email to ${caregiver.email}:`, err.message);
              })
            );

            // Send SMS if phone number exists
            if (caregiver.phone) {
              notificationPromises.push(
                sendMissedDoseSMS({
                  caregiverPhone: caregiver.phone,
                  patientName: patient.name,
                  medicineName: req.body.medicineName,
                  scheduledTime: req.body.scheduledTime
                }).catch(err => {
                  console.error(`Failed to send SMS to ${caregiver.phone}:`, err.message);
                })
              );
            }
          });

          await Promise.allSettled(notificationPromises);
          console.log(`✉️ Missed dose alerts sent to ${patient.caregivers.length} caregiver(s)`);
        }
      } catch (notificationError) {
        // Log error but don't fail the request
        console.error('Error sending caregiver notifications:', notificationError.message);
      }
    }

    res.status(201).json({
      success: true,
      data: populatedRecord
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   GET /api/adherence/stats
// @desc    Get adherence statistics
// @access  Private
router.get('/stats', protect, async (req, res) => {
  try {
    const { days = 7 } = req.query;
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    const records = await AdherenceRecord.find({
      user: req.user.id,
      takenTime: { $gte: startDate }
    });

    const totalDoses = records.length;
    const takenCount = records.filter(r => r.status === 'taken').length;
    const missedCount = records.filter(r => r.status === 'missed').length;
    const delayedCount = records.filter(r => r.status === 'delayed').length;
    const adherenceRate = totalDoses > 0 ? Math.round(((takenCount + delayedCount) / totalDoses) * 100) : 0;
    const onTimeRate = totalDoses > 0 ? Math.round((takenCount / totalDoses) * 100) : 0;

    // Calculate average delay
    const delayedRecords = records.filter(r => r.status === 'delayed' && r.delayMinutes);
    const avgDelay = delayedRecords.length > 0 
      ? Math.round(delayedRecords.reduce((sum, r) => sum + r.delayMinutes, 0) / delayedRecords.length)
      : 0;

    res.json({
      success: true,
      data: {
        period: `Last ${days} days`,
        totalDoses,
        takenCount,
        missedCount,
        delayedCount,
        adherenceRate,
        onTimeRate,
        avgDelayMinutes: avgDelay
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;
