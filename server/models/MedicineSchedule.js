const mongoose = require('mongoose');

const medicineScheduleSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  medicine: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Medicine',
    required: true
  },
  medicineName: {
    type: String,
    required: true
  },
  dosage: {
    type: String,
    required: true
  },
  time: {
    type: String,
    required: true // Format: "HH:MM"
  },
  timeSlot: {
    type: String,
    enum: ['Morning', 'Noon', 'Afternoon', 'Evening', 'Night', 'Bedtime'],
    required: true
  },
  hour: {
    type: Number,
    required: true,
    min: 0,
    max: 23
  },
  minute: {
    type: Number,
    required: true,
    min: 0,
    max: 59
  },
  doseNumber: {
    type: Number,
    required: true
  },
  totalDoses: {
    type: Number,
    required: true
  },
  instructions: {
    type: String
  },
  preferences: {
    mealTiming: {
      type: String,
      enum: ['before', 'after', 'with']
    },
    mealOffset: Number,
    preferredSlot: String,
    emptyStomach: Boolean
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Index for faster queries
medicineScheduleSchema.index({ user: 1, isActive: 1 });
medicineScheduleSchema.index({ user: 1, hour: 1, minute: 1 });
medicineScheduleSchema.index({ user: 1, timeSlot: 1 });

module.exports = mongoose.model('MedicineSchedule', medicineScheduleSchema);
