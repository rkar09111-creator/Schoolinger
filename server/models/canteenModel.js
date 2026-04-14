const mongoose = require('mongoose');

const canteenItemSchema = new mongoose.Schema({
  branch: {
    type: mongoose.Schema.ObjectId,
    ref: 'Branch',
    required: true
  },
  name: {
    type: String,
    required: true
  },
  category: String,
  price: {
    type: Number,
    required: true
  },
  isAvailable: {
    type: Boolean,
    default: true
  },
  nutritionInfo: {
    calories: Number,
    protein: Number,
    carbs: Number,
    fat: Number
  }
}, {
  timestamps: true
});

const canteenOrderSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.ObjectId,
    ref: 'Student',
    required: true
  },
  date: {
    type: Date,
    default: Date.now
  },
  items: [{
    item: {
      type: mongoose.Schema.ObjectId,
      ref: 'CanteenItem'
    },
    qty: Number,
    price: Number
  }],
  total: {
    type: Number,
    required: true
  },
  status: {
    type: String,
    enum: ['pending', 'preparing', 'ready', 'collected'],
    default: 'pending'
  },
  preOrderDeadline: Date
}, {
  timestamps: true
});

const CanteenItem = mongoose.model('CanteenItem', canteenItemSchema);
const CanteenOrder = mongoose.model('CanteenOrder', canteenOrderSchema);

module.exports = { CanteenItem, CanteenOrder };
