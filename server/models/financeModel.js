const mongoose = require('mongoose');

const feeLedgerSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.ObjectId,
    ref: 'Student',
    required: true
  },
  academicYear: {
    type: String,
    required: true
  },
  feeType: {
    type: String, // e.g., 'Tuition', 'Transport', 'Library'
    required: true
  },
  totalDue: {
    type: Number,
    required: true
  },
  paid: {
    type: Number,
    default: 0
  },
  pending: {
    type: Number
  },
  dueDate: Date,
  lateFeeApplied: {
    type: Number,
    default: 0
  },
  discount: {
    type: { type: String },
    amount: Number,
    approvedBy: {
      type: mongoose.Schema.ObjectId,
      ref: 'User'
    }
  },
  status: {
    type: String,
    enum: ['unpaid', 'partially-paid', 'paid', 'overdue'],
    default: 'unpaid'
  }
}, {
  timestamps: true
});

feeLedgerSchema.pre('save', function(next) {
  this.pending = this.totalDue + this.lateFeeApplied - this.paid - (this.discount?.amount || 0);
  if (this.pending <= 0) {
    this.status = 'paid';
  } else if (this.paid > 0) {
    this.status = 'partially-paid';
  }
  next();
});

const feeTransactionSchema = new mongoose.Schema({
  ledger: {
    type: mongoose.Schema.ObjectId,
    ref: 'FeeLedger',
    required: true
  },
  amount: {
    type: Number,
    required: true
  },
  method: {
    type: String,
    enum: ['online', 'cash', 'UPI', 'card'],
    required: true
  },
  transactionId: String,
  status: {
    type: String,
    enum: ['pending', 'success', 'failed', 'refunded'],
    default: 'pending'
  },
  reconciledAt: Date,
  receiptUrl: String,
  remarks: String
}, {
  timestamps: true
});

const payrollRecordSchema = new mongoose.Schema({
  staff: {
    type: mongoose.Schema.ObjectId,
    ref: 'Staff',
    required: true
  },
  month: {
    type: Number,
    required: true
  },
  year: {
    type: Number,
    required: true
  },
  basicSalary: Number,
  allowances: [{
    type: { type: String },
    amount: Number
  }],
  deductions: [{
    type: { type: String },
    amount: Number
  }],
  netSalary: {
    type: Number,
    required: true
  },
  payslipUrl: String,
  status: {
    type: String,
    enum: ['draft', 'approved', 'disbursed'],
    default: 'draft'
  }
}, {
  timestamps: true
});

const FeeLedger = mongoose.model('FeeLedger', feeLedgerSchema);
const FeeTransaction = mongoose.model('FeeTransaction', feeTransactionSchema);
const PayrollRecord = mongoose.model('PayrollRecord', payrollRecordSchema);

module.exports = { FeeLedger, FeeTransaction, PayrollRecord };
