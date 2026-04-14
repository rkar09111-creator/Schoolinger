const mongoose = require('mongoose');

const leaveApplicationSchema = new mongoose.Schema({
  applicant: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true
  },
  type: {
    type: String, // e.g., 'Sick', 'Casual', 'Earned'
    required: true
  },
  fromDate: {
    type: Date,
    required: true
  },
  toDate: {
    type: Date,
    required: true
  },
  reason: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: 'pending'
  },
  approvedBy: {
    type: mongoose.Schema.ObjectId,
    ref: 'User'
  },
  attachmentUrl: String
}, {
  timestamps: true
});

const busRouteSchema = new mongoose.Schema({
  branch: {
    type: mongoose.Schema.ObjectId,
    ref: 'Branch',
    required: true
  },
  routeName: {
    type: String,
    required: true
  },
  stops: [{
    name: String,
    lat: Number,
    lng: Number,
    eta: String // e.g., '07:30 AM'
  }],
  driver: {
    type: mongoose.Schema.ObjectId,
    ref: 'Staff'
  },
  vehicleNumber: String,
  capacity: Number,
  currentLat: Number,
  currentLng: Number
}, {
  timestamps: true
});

const alumniProfileSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.ObjectId,
    ref: 'Student',
    required: true
  },
  graduationYear: {
    type: Number,
    required: true
  },
  currentOrg: String,
  currentRole: String,
  linkedIn: String,
  willingToMentor: {
    type: Boolean,
    default: false
  },
  mentorSlots: [{
    day: String,
    time: String
  }]
}, {
  timestamps: true
});

const LeaveApplication = mongoose.model('LeaveApplication', leaveApplicationSchema);
const BusRoute = mongoose.model('BusRoute', busRouteSchema);
const AlumniProfile = mongoose.model('AlumniProfile', alumniProfileSchema);

module.exports = { LeaveApplication, BusRoute, AlumniProfile };
