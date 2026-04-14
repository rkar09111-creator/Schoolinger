const { FeeLedger, FeeTransaction } = require('../models/financeModel');
const { Student } = require('../models/studentStaffModel');

/**
 * Generate fee ledgers for all students in a grade/branch for a new term
 */
exports.generateBulkFees = async (branchId, academicYear, feeType, amount, dueDate) => {
  const students = await Student.find({ branch: branchId });
  
  const ledgerPromises = students.map(student => {
    return FeeLedger.create({
      student: student._id,
      academicYear,
      feeType,
      totalDue: amount,
      dueDate
    });
  });

  return await Promise.all(ledgerPromises);
};

/**
 * Apply late fees to all overdue ledgers
 */
exports.applyLateFees = async (branchId, lateFeeAmount) => {
  const today = new Date();
  
  const overdueLedgers = await FeeLedger.find({
    status: { $ne: 'paid' },
    dueDate: { $lt: today }
  });

  const updatePromises = overdueLedgers.map(ledger => {
    ledger.lateFeeApplied += lateFeeAmount;
    return ledger.save();
  });

  return await Promise.all(updatePromises);
};

/**
 * Record a payment and reconcile the ledger
 */
exports.processPayment = async (ledgerId, amount, method, transactionId) => {
  const ledger = await FeeLedger.findById(ledgerId);
  if (!ledger) throw new Error('Ledger not found');

  const transaction = await FeeTransaction.create({
    ledger: ledgerId,
    amount,
    method,
    transactionId,
    status: 'success' // In real world, this depends on gateway webhook
  });

  ledger.paid += amount;
  await ledger.save();

  return transaction;
};
