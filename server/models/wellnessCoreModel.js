const mongoose = require('mongoose');

const mentalHealthIndexSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.ObjectId,
    ref: 'Student',
    required: true
  },
  date: {
    type: Date,
    default: Date.now
  },
  anxietyScore: Number,
  engagementScore: Number,
  riskLevel: {
    type: String,
    enum: ['low', 'medium', 'high', 'critical'],
    default: 'low'
  },
  flaggedBy: {
    type: String,
    enum: ['system', 'teacher']
  },
  counselorNote: String,
  parentNotified: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

const microBadgeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  description: String,
  iconUrl: String,
  criteria: {
    type: { type: String },
    threshold: Number
  }
}, {
  timestamps: true
});

const badgeEarnedSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.ObjectId,
    ref: 'Student',
    required: true
  },
  badge: {
    type: mongoose.Schema.ObjectId,
    ref: 'MicroBadge',
    required: true
  },
  earnedAt: {
    type: Date,
    default: Date.now
  },
  awardedBy: {
    type: mongoose.Schema.ObjectId,
    ref: 'User'
  }
}, {
  timestamps: true
});

const carbonLogSchema = new mongoose.Schema({
  branch: {
    type: mongoose.Schema.ObjectId,
    ref: 'Branch',
    required: true
  },
  month: Number,
  year: Number,
  paperUsed: Number, // in reams
  electricityKWh: Number,
  waterLitres: Number,
  carbonKg: Number,
  comparedToPreviousMonth: Number
}, {
  timestamps: true
});

const notificationSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true
  },
  type: String,
  title: String,
  message: String,
  isRead: {
    type: Boolean,
    default: false
  },
  actionUrl: String,
  expiresAt: Date
}, {
  timestamps: true
});

const auditLogSchema = new mongoose.Schema({
  actor: {
    type: mongoose.Schema.ObjectId,
    ref: 'User'
  },
  actorRole: String,
  action: String, // e.g., 'CREATE', 'UPDATE', 'DELETE'
  entity: String, // e.g., 'Student'
  entityId: mongoose.Schema.ObjectId,
  before: mongoose.Schema.Types.Mixed,
  after: mongoose.Schema.Types.Mixed,
  ipAddress: String,
  userAgent: String
}, {
  timestamps: true
});

const emergencyAlertSchema = new mongoose.Schema({
  initiator: {
    type: mongoose.Schema.ObjectId,
    ref: 'User'
  },
  type: {
    type: String,
    enum: ['fire', 'medical', 'lockdown', 'drill'],
    required: true
  },
  branch: {
    type: mongoose.Schema.ObjectId,
    ref: 'Branch',
    required: true
  },
  triggeredAt: {
    type: Date,
    default: Date.now
  },
  resolvedAt: Date,
  affectedCount: Number,
  responseLog: [String]
}, {
  timestamps: true
});

const MentalHealthIndex = mongoose.model('MentalHealthIndex', mentalHealthIndexSchema);
const MicroBadge = mongoose.model('MicroBadge', microBadgeSchema);
const BadgeEarned = mongoose.model('BadgeEarned', badgeEarnedSchema);
const CarbonLog = mongoose.model('CarbonLog', carbonLogSchema);
const Notification = mongoose.model('Notification', notificationSchema);
const AuditLog = mongoose.model('AuditLog', auditLogSchema);
const EmergencyAlert = mongoose.model('EmergencyAlert', emergencyAlertSchema);

module.exports = {
  MentalHealthIndex,
  MicroBadge,
  BadgeEarned,
  CarbonLog,
  Notification,
  AuditLog,
  EmergencyAlert
};
