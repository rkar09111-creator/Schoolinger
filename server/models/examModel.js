const mongoose = require('mongoose');

const attendanceSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.ObjectId,
    ref: 'Student',
    required: true
  },
  date: {
    type: Date,
    required: true
  },
  status: {
    type: String,
    enum: ['present', 'absent', 'late', 'excused'],
    required: true
  },
  markedBy: {
    type: mongoose.Schema.ObjectId,
    ref: 'User'
  },
  syncStatus: {
    type: String,
    enum: ['pending', 'synced'],
    default: 'synced'
  },
  remarks: String
}, {
  timestamps: true
});

attendanceSchema.index({ student: 1, date: 1 }, { unique: true });

const examScheduleSchema = new mongoose.Schema({
  branch: {
    type: mongoose.Schema.ObjectId,
    ref: 'Branch',
    required: true
  },
  title: {
    type: String, // e.g., 'Term 1 Midterm'
    required: true
  },
  grade: String,
  subject: {
    type: mongoose.Schema.ObjectId,
    ref: 'Subject',
    required: true
  },
  date: Date,
  startTime: String,
  duration: Number, // in minutes
  maxMarks: {
    type: Number,
    required: true
  },
  room: {
    type: mongoose.Schema.ObjectId,
    ref: 'Room'
  }
}, {
  timestamps: true
});

const examResultSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.ObjectId,
    ref: 'Student',
    required: true
  },
  exam: {
    type: mongoose.Schema.ObjectId,
    ref: 'ExamSchedule',
    required: true
  },
  marksObtained: {
    type: Number,
    required: true
  },
  grade: String,
  percentile: Number,
  rank: Number,
  isPassed: {
    type: Boolean,
    default: true
  },
  teacherRemarks: String,
  isPublished: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

const academicRankSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.ObjectId,
    ref: 'Student',
    required: true
  },
  academicYear: String,
  term: String,
  classRank: Number,
  gradeRank: Number,
  percentile: Number,
  totalMarks: Number,
  averageMarks: Number,
  tieBreakScore: Number // composite of attendance + behavior
}, {
  timestamps: true
});

const Attendance = mongoose.model('Attendance', attendanceSchema);
const ExamSchedule = mongoose.model('ExamSchedule', examScheduleSchema);
const ExamResult = mongoose.model('ExamResult', examResultSchema);
const AcademicRank = mongoose.model('AcademicRank', academicRankSchema);

module.exports = { Attendance, ExamSchedule, ExamResult, AcademicRank };
