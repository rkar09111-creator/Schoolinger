const mongoose = require('mongoose');

const institutionSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'An institution must have a name'],
    unique: true,
    trim: true
  },
  logo: String,
  website: String,
  email: String,
  phone: String,
  address: String,
  settings: {
    theme: {
      type: String,
      default: 'default'
    },
    language: {
      type: String,
      default: 'en'
    },
    currency: {
      type: String,
      default: 'INR'
    }
  },
  active: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

const branchSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'A branch must have a name'],
    trim: true
  },
  institution: {
    type: mongoose.Schema.ObjectId,
    ref: 'Institution',
    required: [true, 'A branch must belong to an institution']
  },
  address: String,
  city: String,
  state: String,
  zipCode: String,
  phone: String,
  email: String,
  principal: {
    type: mongoose.Schema.ObjectId,
    ref: 'User'
  },
  capacity: Number,
  timezone: {
    type: String,
    default: 'UTC+5:30'
  },
  facilities: [String],
  active: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Compound index to ensure branch names are unique within an institution
branchSchema.index({ name: 1, institution: 1 }, { unique: true });

const Institution = mongoose.model('Institution', institutionSchema);
const Branch = mongoose.model('Branch', branchSchema);

module.exports = { Institution, Branch };
