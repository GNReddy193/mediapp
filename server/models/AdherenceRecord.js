const mongoose = require('mongoose');

const adherenceRecordSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  reminder: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Reminder',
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
  scheduledTime: {
    type: Date,
    required: true
  },
  takenTime: {
    type: Date,
    required: true
  },
  status: {
    type: String,
    enum: ['taken', 'missed', 'delayed'],
    required: true
  },
  delayMinutes: {
    type: Number,
    default: 0
  },
  notes: {
    type: String
  }
}, {
  timestamps: true
});

// Index for faster queries
adherenceRecordSchema.index({ user: 1, takenTime: -1 });
adherenceRecordSchema.index({ user: 1, status: 1 });

module.exports = mongoose.model('AdherenceRecord', adherenceRecordSchema);
