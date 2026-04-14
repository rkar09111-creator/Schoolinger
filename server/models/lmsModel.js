const mongoose = require('mongoose');

const lessonPostSchema = new mongoose.Schema({
  teacher: {
    type: mongoose.Schema.ObjectId,
    ref: 'Staff',
    required: true
  },
  section: {
    type: mongoose.Schema.ObjectId,
    ref: 'Section',
    required: true
  },
  subject: {
    type: mongoose.Schema.ObjectId,
    ref: 'Subject',
    required: true
  },
  title: {
    type: String,
    required: true
  },
  content: {
    type: String, // dynamic HTML from Quill
    required: true
  },
  attachments: [String],
  videoUrl: String,
  youtubeEmbed: String,
  publishedAt: {
    type: Date,
    default: Date.now
  },
  reactions: [{
    type: { type: String }, // e.g., 'like', 'books', 'question'
    users: [{ type: mongoose.Schema.ObjectId, ref: 'User' }]
  }]
}, {
  timestamps: true
});

const doubtSchema = new mongoose.Schema({
  post: {
    type: mongoose.Schema.ObjectId,
    ref: 'LessonPost'
  },
  student: {
    type: mongoose.Schema.ObjectId,
    ref: 'Student',
    required: true
  },
  question: {
    type: String,
    required: true
  },
  answer: String,
  isResolved: {
    type: Boolean,
    default: false
  },
  repliedBy: {
    type: mongoose.Schema.ObjectId,
    ref: 'User'
  }
}, {
  timestamps: true
});

const assignmentSchema = new mongoose.Schema({
  teacher: {
    type: mongoose.Schema.ObjectId,
    ref: 'Staff',
    required: true
  },
  section: {
    type: mongoose.Schema.ObjectId,
    ref: 'Section',
    required: true
  },
  subject: {
    type: mongoose.Schema.ObjectId,
    ref: 'Subject',
    required: true
  },
  title: {
    type: String,
    required: true
  },
  instructions: String,
  dueDate: Date,
  maxMarks: Number,
  attachments: [String],
  aiIntegrityScore: Number
}, {
  timestamps: true
});

const submissionSchema = new mongoose.Schema({
  assignment: {
    type: mongoose.Schema.ObjectId,
    ref: 'Assignment',
    required: true
  },
  student: {
    type: mongoose.Schema.ObjectId,
    ref: 'Student',
    required: true
  },
  content: String,
  attachmentUrl: String,
  marksAwarded: Number,
  feedback: String,
  submittedAt: {
    type: Date,
    default: Date.now
  },
  lateSubmission: {
    type: Boolean,
    default: false
  },
  plagiarismScore: Number,
  aiDetectionScore: Number
}, {
  timestamps: true
});

const LessonPost = mongoose.model('LessonPost', lessonPostSchema);
const Doubt = mongoose.model('Doubt', doubtSchema);
const Assignment = mongoose.model('Assignment', assignmentSchema);
const Submission = mongoose.model('Submission', submissionSchema);

module.exports = { LessonPost, Doubt, Assignment, Submission };
