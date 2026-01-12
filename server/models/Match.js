const mongoose = require('mongoose');

const matchSchema = new mongoose.Schema({
  student1: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  student2: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  matchedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  matchType: {
    type: String,
    enum: ['automatic', 'manual'],
    default: 'manual'
  },
  status: {
    type: String,
    enum: ['pending', 'active', 'completed', 'cancelled'],
    default: 'pending'
  },
  matchedAt: {
    type: Date,
    default: Date.now
  },
  notes: {
    type: String
  },
  matchScore: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Match', matchSchema);
