const mongoose = require('mongoose');

const roomSchema = new mongoose.Schema({
  branch: {
    type: mongoose.Schema.ObjectId,
    ref: 'Branch',
    required: true
  },
  number: {
    type: String,
    required: true
  },
  type: {
    type: String,
    enum: ['classroom', 'lab', 'hall', 'office', 'other'],
    default: 'classroom'
  },
  capacity: Number,
  facilities: [String]
}, {
  timestamps: true
});

const inventoryItemSchema = new mongoose.Schema({
  branch: {
    type: mongoose.Schema.ObjectId,
    ref: 'Branch',
    required: true
  },
  name: {
    type: String,
    required: true
  },
  category: {
    type: String,
    enum: ['book', 'uniform', 'gear', 'stationary', 'other'],
    required: true
  },
  sku: String,
  price: Number,
  stockQty: {
    type: Number,
    default: 0
  },
  reorderLevel: {
    type: Number,
    default: 10
  },
  images: [String],
  grade: String // if applicable
}, {
  timestamps: true
});

const orderSchema = new mongoose.Schema({
  parent: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true
  },
  student: {
    type: mongoose.Schema.ObjectId,
    ref: 'Student',
    required: true
  },
  items: [{
    item: {
      type: mongoose.Schema.ObjectId,
      ref: 'InventoryItem'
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
    enum: ['pending', 'paid', 'ready', 'collected'],
    default: 'pending'
  },
  qrCode: String,
  pickupToken: String,
  paymentId: String,
  fulfilledBy: {
    type: mongoose.Schema.ObjectId,
    ref: 'User'
  },
  fulfilledAt: Date
}, {
  timestamps: true
});

const Room = mongoose.model('Room', roomSchema);
const InventoryItem = mongoose.model('InventoryItem', inventoryItemSchema);
const Order = mongoose.model('Order', orderSchema);

module.exports = { Room, InventoryItem, Order };
