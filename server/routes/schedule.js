const express = require('express');
const router = express.Router();
const Medicine = require('../models/Medicine');
const MedicineSchedule = require('../models/MedicineSchedule');
const Reminder = require('../models/Reminder');
const ScheduleGenerator = require('../services/scheduleGenerator');
const { protect } = require('../middleware/auth');

// @route   POST /api/schedule/generate
// @desc    Generate personalized daily schedule from medicines
// @access  Private
router.post('/generate', protect, async (req, res) => {
  try {
    const { medicineIds } = req.body;

    // Get medicines
    let medicines;
    if (medicineIds && medicineIds.length > 0) {
      medicines = await Medicine.find({
        _id: { $in: medicineIds },
        user: req.user.id,
        isActive: true
      });
    } else {
      // Generate for all active medicines
      medicines = await Medicine.find({
        user: req.user.id,
        isActive: true
      });
    }

    if (medicines.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'No medicines found'
      });
    }

    // Generate schedule
    const dailySchedule = ScheduleGenerator.generateDailySchedule(medicines);

    // Save schedule to database
    await MedicineSchedule.deleteMany({ user: req.user.id }); // Clear old schedule

    const scheduleRecords = dailySchedule.schedule.map(dose => ({
      user: req.user.id,
      medicine: dose.medicineId,
      medicineName: dose.medicineName,
      dosage: dose.dosage,
      time: dose.time,
      timeSlot: dose.timeSlot,
      hour: dose.hour,
      minute: dose.minute,
      doseNumber: dose.doseNumber,
      totalDoses: dose.totalDoses,
      instructions: dose.instructions,
      preferences: dose.preferences
    }));

    await MedicineSchedule.insertMany(scheduleRecords);

    res.json({
      success: true,
      message: 'Schedule generated successfully',
      data: dailySchedule
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   GET /api/schedule
// @desc    Get current daily schedule
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    const schedule = await MedicineSchedule.find({
      user: req.user.id,
      isActive: true
    })
    .populate('medicine', 'name dosage frequency instructions')
    .sort({ hour: 1, minute: 1 });

    // Group by time slot
    const groupedSchedule = {
      morning: [],
      noon: [],
      afternoon: [],
      evening: [],
      night: [],
      bedtime: []
    };

    schedule.forEach(dose => {
      const slot = dose.timeSlot.toLowerCase();
      if (groupedSchedule[slot]) {
        groupedSchedule[slot].push(dose);
      }
    });

    res.json({
      success: true,
      count: schedule.length,
      data: {
        schedule,
        groupedBySlot: groupedSchedule
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   POST /api/schedule/create-reminders
// @desc    Create reminders from current schedule
// @access  Private
router.post('/create-reminders', protect, async (req, res) => {
  try {
    const schedule = await MedicineSchedule.find({
      user: req.user.id,
      isActive: true
    });

    if (schedule.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'No schedule found. Generate a schedule first.'
      });
    }

    // Delete existing reminders
    await Reminder.deleteMany({ user: req.user.id });

    // Create reminders from schedule
    const reminders = schedule.map(dose => {
      const nextDose = new Date();
      nextDose.setHours(dose.hour, dose.minute, 0, 0);
      
      if (nextDose < new Date()) {
        nextDose.setDate(nextDose.getDate() + 1);
      }

      return {
        user: req.user.id,
        medicine: dose.medicine,
        time: dose.time,
        timeSlot: dose.timeSlot,
        doseCount: 1,
        voiceEnabled: true,
        repeatDaily: true,
        nextDose: nextDose,
        isActive: true
      };
    });

    const createdReminders = await Reminder.insertMany(reminders);

    res.json({
      success: true,
      message: `${createdReminders.length} reminders created successfully`,
      data: createdReminders
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   GET /api/schedule/next-dose
// @desc    Get next upcoming dose
// @access  Private
router.get('/next-dose', protect, async (req, res) => {
  try {
    const now = new Date();
    const currentHour = now.getHours();
    const currentMinute = now.getMinutes();

    const schedule = await MedicineSchedule.find({
      user: req.user.id,
      isActive: true
    })
    .populate('medicine', 'name dosage')
    .sort({ hour: 1, minute: 1 });

    // Find next dose
    let nextDose = schedule.find(dose => {
      return dose.hour > currentHour || 
             (dose.hour === currentHour && dose.minute > currentMinute);
    });

    // If no dose found today, get first dose of tomorrow
    if (!nextDose && schedule.length > 0) {
      nextDose = schedule[0];
    }

    res.json({
      success: true,
      data: nextDose
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   DELETE /api/schedule
// @desc    Clear schedule
// @access  Private
router.delete('/', protect, async (req, res) => {
  try {
    await MedicineSchedule.deleteMany({ user: req.user.id });

    res.json({
      success: true,
      message: 'Schedule cleared successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;
