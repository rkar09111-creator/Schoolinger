import React, { useState } from 'react';
import { useManagementStore } from '../services/managementStore';
import ModuleShell from '../components/ModuleShell';
import { motion, AnimatePresence } from 'framer-motion';
import { Wallet, Plus, ArrowUpRight, ArrowDownRight, Printer, Filter, CreditCard, ShieldAlert, X as XIcon } from 'lucide-react';

const ExpenseRegistry = () => {
  const { expenses, finances, addExpense } = useManagementStore();
  const [showForm, setShowForm] = useState(false);
  const [newExp, setNewExp] = useState({ title: '', amount: '', category: 'Utilities' });

  const yieldValue = finances.totalRevenue - expenses.totalExpenses;

  const handleSubmit = (e) => {
    e.preventDefault();
    addExpense({ ...newExp, amount: Number(newExp.amount) });
    setShowForm(false);
    setNewExp({ title: '', amount: '', category: 'Utilities' });
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <ModuleShell 
        title="Institutional Financial Vault"
        description="Comprehensive operational outflow registry and net institutional yield analytics."
        stats={[
          { label: 'Total Revenue', value: `$${finances.totalRevenue.toLocaleString()}`, change: '+12%', trend: 'up' },
          { label: 'Op-Ex Ledger', value: `$${expenses.totalExpenses.toLocaleString()}`, change: '+5%', trend: 'up' },
          { label: 'Net Core Yield', value: `$${yieldValue.toLocaleString()}`, change: yieldValue > 0 ? '+7%' : '-2%', trend: yieldValue > 0 ? 'up' : 'down' },
          { label: 'Vault Integrity', value: '100%', change: 'Synced', trend: 'up' },
        ]}
        tableHeaders={['ID', 'Description', 'Tier / Category', 'Institutional Amount', 'Timestamp']}
        tableData={expenses.ledger.map(e => ({
          id: e.id,
          title: e.title,
          category: <span className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">{e.category}</span>,
          amount: <span className="text-rose-400 font-bold">-$ {e.amount.toLocaleString()}</span>,
          date: e.date
        }))}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-slate-900 border border-slate-800 p-8 rounded-[2.5rem] shadow-2xl relative overflow-hidden group">
           <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-bold text-white">Record Outflow</h3>
              <button 
                onClick={() => setShowForm(true)}
                className="p-3 bg-rose-500/10 text-rose-500 rounded-2xl hover:bg-rose-500 hover:text-white transition-all"
              >
                <Plus size={20} />
              </button>
           </div>
           
           <div className="space-y-4">
              {expenses.ledger.slice(0, 3).map(e => (
                 <div key={e.id} className="p-4 bg-slate-950 border border-slate-800 rounded-2xl flex items-center justify-between hover:border-rose-500/30 transition-all">
                    <div className="flex items-center">
                       <div className="p-2 bg-rose-500/10 text-rose-500 rounded-lg mr-4">
                          <ArrowUpRight size={16} />
                       </div>
                       <div>
                          <p className="text-sm font-bold text-white">{e.title}</p>
                          <p className="text-[10px] text-slate-500 uppercase font-black">{e.category}</p>
                       </div>
                    </div>
                    <span className="text-sm font-black text-rose-400">-$ {e.amount}</span>
                 </div>
              ))}
           </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-8 rounded-[2.5rem] shadow-2xl flex flex-col items-center justify-center text-center relative overflow-hidden">
           <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent pointer-events-none" />
           <div className="p-6 bg-emerald-500/10 text-emerald-500 rounded-full mb-6 relative">
              <Wallet size={48} />
              <div className="absolute -top-2 -right-2 w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center text-white border-4 border-slate-900">
                <ShieldAlert size={12} />
              </div>
           </div>
           <h3 className="text-2xl font-black text-white mb-2">Institutional Solvency</h3>
           <p className="text-slate-500 text-sm max-w-xs mb-8">Current net liquid assets after operational protocol payout cycles.</p>
           <div className="text-4xl font-black text-emerald-400 tracking-tighter">$ {yieldValue.toLocaleString()}</div>
           <div className="mt-4 px-4 py-1.5 bg-emerald-500/10 text-emerald-500 text-[10px] font-black uppercase tracking-widest rounded-full">Liquid Reserve Secure</div>
        </div>
      </div>

      <AnimatePresence>
        {showForm && (
           <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowForm(false)} className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-[60]" />
            <motion.div initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} className="fixed right-0 top-0 h-full w-full max-w-md bg-slate-900 border-l border-slate-800 z-[70] shadow-2xl p-8">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-xl font-bold text-white">Record Resource Outflow</h2>
                <button onClick={() => setShowForm(false)} className="p-2 hover:bg-slate-800 rounded-lg text-slate-400"><XIcon size={20} /></button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Outflow Purpose / Title</label>
                  <input required value={newExp.title} onChange={(e) => setNewExp({...newExp, title: e.target.value})} className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-white" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Amount ($)</label>
                  <input required type="number" value={newExp.amount} onChange={(e) => setNewExp({...newExp, amount: e.target.value})} className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-white" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Tier / Category</label>
                  <select value={newExp.category} onChange={(e) => setNewExp({...newExp, category: e.target.value})} className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-white">
                    <option>Utilities</option>
                    <option>Academic</option>
                    <option>Payroll</option>
                    <option>Infrastructure</option>
                  </select>
                </div>
                <button type="submit" className="w-full bg-rose-600 hover:bg-rose-500 text-white font-bold py-4 rounded-xl mt-8 transition-all">Authorize Resource Outflow</button>
              </form>
            </motion.div>
           </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ExpenseRegistry;
