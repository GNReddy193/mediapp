const mongoose = require('mongoose');

const reminderSchema = new mongoose.Schema({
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
  time: {
    type: String,
    required: true
  },
  timeSlot: {
    type: String,
    enum: ['Morning', 'Noon', 'Evening', 'Bedtime'],
    required: true
  },
  doseCount: {
    type: Number,
    default: 1,
    min: 1
  },
  voiceEnabled: {
    type: Boolean,
    default: true
  },
  repeatDaily: {
    type: Boolean,
    default: true
  },
  isActive: {
    type: Boolean,
    default: true
  },
  nextDose: {
    type: Date,
    required: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Reminder', reminderSchema);
