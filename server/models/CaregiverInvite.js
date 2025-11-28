const mongoose = require('mongoose');

const caregiverInviteSchema = new mongoose.Schema({
  patient: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  caregiverEmail: {
    type: String,
    required: true,
    lowercase: true,
    trim: true
  },
  caregiverName: {
    type: String,
    trim: true
  },
  caregiverPhone: {
    type: String,
    trim: true
  },
  status: {
    type: String,
    enum: ['pending', 'accepted', 'declined', 'cancelled'],
    default: 'pending'
  },
  inviteToken: {
    type: String,
    required: true,
    index: true
  },
  expiresAt: {
    type: Date,
    required: true,
    default: () => new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) // 7 days
  }
}, {
  timestamps: true
});

// Index for faster queries
caregiverInviteSchema.index({ patient: 1, status: 1 });

module.exports = mongoose.model('CaregiverInvite', caregiverInviteSchema);
