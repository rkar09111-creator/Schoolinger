const mongoose = require('mongoose');

const sectionSchema = new mongoose.Schema({
  branch: {
    type: mongoose.Schema.ObjectId,
    ref: 'Branch',
    required: true
  },
  grade: {
    type: String, // e.g., 'Grade 10'
    required: true
  },
  section: {
    type: String, // e.g., 'A', 'B'
    required: true
  },
  classTeacher: {
    type: mongoose.Schema.ObjectId,
    ref: 'Staff'
  },
  capacity: {
    type: Number,
    default: 30
  },
  currentStrength: {
    type: Number,
    default: 0
  },
  academicYear: {
    type: String,
    required: true
  },
  room: {
    type: mongoose.Schema.ObjectId,
    ref: 'Room'
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

const subjectSchema = new mongoose.Schema({
  branch: {
    type: mongoose.Schema.ObjectId,
    ref: 'Branch',
    required: true
  },
  name: {
    type: String,
    required: true
  },
  code: {
    type: String,
    required: true
  },
  gradeLevel: String,
  isElective: {
    type: Boolean,
    default: false
  },
  creditHours: Number,
  syllabusUrl: String
}, {
  timestamps: true
});

const timetableSchema = new mongoose.Schema({
  section: {
    type: mongoose.Schema.ObjectId,
    ref: 'Section',
    required: true
  },
  academicYear: {
    type: String,
    required: true
  },
  slots: [{
    day: {
      type: String,
      enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
    },
    period: Number,
    subject: {
      type: mongoose.Schema.ObjectId,
      ref: 'Subject'
    },
    teacher: {
      type: mongoose.Schema.ObjectId,
      ref: 'Staff'
    },
    room: {
      type: mongoose.Schema.ObjectId,
      ref: 'Room'
    },
    startTime: String,
    endTime: String
  }]
}, {
  timestamps: true
});

const Section = mongoose.model('Section', sectionSchema);
const Subject = mongoose.model('Subject', subjectSchema);
const Timetable = mongoose.model('Timetable', timetableSchema);

module.exports = { Section, Subject, Timetable };
