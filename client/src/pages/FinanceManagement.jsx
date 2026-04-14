import React, { useState } from 'react';
import { useManagementStore } from '../services/managementStore';
import ModuleShell from '../components/ModuleShell';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CreditCard, CheckCircle, TrendingUp } from 'lucide-react';

const FinanceManagement = () => {
  const { finances, students, recordPayment } = useManagementStore();
  const [showPaymentForm, setShowPaymentForm] = useState(false);
  const [payment, setPayment] = useState({ student: '', amount: 0, type: 'Tuition', method: 'UPI' });

  const handlePaymentSubmit = (e) => {
    e.preventDefault();
    recordPayment({ ...payment, amount: parseFloat(payment.amount) });
    setShowPaymentForm(false);
    setPayment({ student: '', amount: 0, type: 'Tuition', method: 'UPI' });
  };

  return (
    <div className="relative">
      <ModuleShell 
        title="Institutional Finance Center"
        description="Monitor revenue streams, fee collections, and disbursement protocols."
        stats={[
          { label: 'Total Revenue', value: `$${finances.totalRevenue.toLocaleString()}`, change: '+$1,200', trend: 'up' },
          { label: 'Pending Dues', value: `$${students.reduce((acc, s) => acc + (s.balance || 0), 0).toLocaleString()}`, change: '-5%', trend: 'down' },
          { label: 'Collection Rate', value: '92.4%', change: '+1.2%', trend: 'up' },
          { label: 'Active Ledgers', value: finances.ledger.length, change: 'Stable', trend: 'up' },
        ]}
        tableHeaders={['TX-ID', 'Student', 'Amount', 'Type', 'Method', 'Date']}
        tableData={finances.ledger}
      />

      <button 
        onClick={() => setShowPaymentForm(true)}
        className="fixed bottom-8 right-8 w-14 h-14 bg-emerald-600 rounded-full flex items-center justify-center text-white shadow-2xl hover:scale-110 active:scale-95 transition-all z-50 group"
      >
        <CreditCard size={24} />
      </button>

      <AnimatePresence>
        {showPaymentForm && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowPaymentForm(false)} className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-[60]" />
            <motion.div initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} className="fixed right-0 top-0 h-full w-full max-w-md bg-slate-900 border-l border-slate-800 z-[70] shadow-2xl p-8">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="text-xl font-bold text-white">Record Fee Payment</h2>
                  <p className="text-slate-500 text-xs mt-1">Direct ledger entry protocol</p>
                </div>
                <button onClick={() => setShowPaymentForm(false)} className="p-2 hover:bg-slate-800 rounded-lg text-slate-400"><X size={20} /></button>
              </div>

              <form onSubmit={handlePaymentSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Select Student</label>
                  <select 
                    required 
                    value={payment.student} 
                    onChange={(e) => setPayment({...payment, student: e.target.value})}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-white"
                  >
                    <option value="">Select Protocol Target</option>
                    {students.map(s => (
                      <option key={s.id} value={s.name}>{s.name} (Due: ${s.balance})</option>
                    ))}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Amount ($)</label>
                    <input required type="number" value={payment.amount} onChange={(e) => setPayment({...payment, amount: e.target.value})} className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-white" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Type</label>
                    <select value={payment.type} onChange={(e) => setPayment({...payment, type: e.target.value})} className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-white">
                      <option value="Tuition">Tuition</option>
                      <option value="Transport">Transport</option>
                      <option value="Library">Library</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Method</label>
                  <select value={payment.method} onChange={(e) => setPayment({...payment, method: e.target.value})} className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-white">
                    <option value="UPI">UPI / Digital</option>
                    <option value="Cash">Cash Record</option>
                    <option value="Card">Terminal Card</option>
                  </select>
                </div>

                <div className="pt-8">
                  <button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-4 rounded-xl shadow-lg shadow-emerald-600/20 transition-all flex items-center justify-center">
                    <TrendingUp size={18} className="mr-2" />
                    Authorize Transaction
                  </button>
                </div>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default FinanceManagement;
