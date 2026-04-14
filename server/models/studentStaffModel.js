const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: [true, 'Student must have a user account']
  },
  branch: {
    type: mongoose.Schema.ObjectId,
    ref: 'Branch',
    required: [true, 'Student must belong to a branch']
  },
  admissionNumber: {
    type: String,
    required: [true, 'Admission number is required'],
    unique: true
  },
  rollNumber: String,
  section: {
    type: mongoose.Schema.ObjectId,
    ref: 'Section'
  },
  guardianIds: [{
    type: mongoose.Schema.ObjectId,
    ref: 'User'
  }],
  dateOfBirth: Date,
  gender: {
    type: String,
    enum: ['Male', 'Female', 'Other']
  },
  bloodGroup: String,
  medicalNotes: String,
  photo: String,
  transferCertificate: String,
  behavioralScore: {
    type: Number,
    default: 100
  },
  dropoutRiskScore: {
    type: Number,
    default: 0,
    min: 0,
    max: 100
  },
  academicYear: String,
  lastSchool: String,
  hobbies: [String]
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

const staffSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: [true, 'Staff must have a user account']
  },
  branch: {
    type: mongoose.Schema.ObjectId,
    ref: 'Branch',
    required: [true, 'Staff must belong to a branch']
  },
  employeeId: {
    type: String,
    required: [true, 'Employee ID is required'],
    unique: true
  },
  department: String,
  designation: String,
  joiningDate: Date,
  qualifications: [String],
  subjects: [{
    type: mongoose.Schema.ObjectId,
    ref: 'Subject'
  }],
  maxWeeklyHours: {
    type: Number,
    default: 40
  },
  substituteAvailable: {
    type: Boolean,
    default: true
  },
  salaryStructure: {
    basic: Number,
    allowances: [{
      type: { type: String },
      amount: Number
    }],
    deductions: [{
      type: { type: String },
      amount: Number
    }]
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

const Student = mongoose.model('Student', studentSchema);
const Staff = mongoose.model('Staff', staffSchema);

module.exports = { Student, Staff };
