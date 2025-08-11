const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  type: {
    type: String,
    enum: ['rank', 'win', 'task', 'honor', 'other'],
    required: true
  },
  server: {
    type: String,
    enum: ['wx-android', 'wx-ios', 'qq-android', 'qq-ios'],
    required: true
  },
  startRank: {
    type: String,
    default: ''
  },
  targetRank: {
    type: String,
    default: ''
  },
  hero: {
    type: String,
    default: ''
  },
  currentPower: {
    type: Number,
    default: 0
  },
  targetPower: {
    type: Number,
    default: 0
  },
  winRate: {
    type: Number,
    default: 0
  },
  days: {
    type: Number,
    required: true
  },
  description: {
    type: String,
    default: ''
  },
  price: {
    type: Number,
    required: true
  },
  status: {
    type: String,
    enum: ['pending', 'accepted', 'inProgress', 'completed', 'cancelled'],
    default: 'pending'
  },
  playerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null
  }
}, { timestamps: true });

const Order = mongoose.model('Order', orderSchema);
module.exports = Order;