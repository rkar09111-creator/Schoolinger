import React, { useState } from 'react';
import { useManagementStore } from '../services/managementStore';
import ModuleShell from '../components/ModuleShell';
import { motion, AnimatePresence } from 'framer-motion';
import { X, UserPlus, UploadCloud, FileText, ShieldCheck } from 'lucide-react';
import { parseManagementCSV, STAFF_CSV_SCHEMA } from '../services/csvParser';

const StaffManagement = () => {
  const { staff, addStaff, removeStaff, bulkAddStaff } = useManagementStore();
  const [activeTab, setActiveTab] = useState('Academic');
  const [showAddForm, setShowAddForm] = useState(false);
  const [showBulkForm, setShowBulkForm] = useState(false);
  const [newStaff, setNewStaff] = useState({ name: '', role: 'Teacher', department: 'Mathematics' });
  const [csvText, setCsvText] = useState('');

  const filteredStaff = staff.filter(s => 
    activeTab === 'Academic' ? s.role === 'Teacher' : s.role === 'Worker'
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    addStaff(newStaff);
    setShowAddForm(false);
    setNewStaff({ name: '', role: 'Teacher', department: 'Mathematics' });
  };

  const handleBulkSubmit = (e) => {
    e.preventDefault();
    try {
      const parsed = parseManagementCSV(csvText, STAFF_CSV_SCHEMA);
      bulkAddStaff(parsed);
      setShowBulkForm(false);
      setCsvText('');
    } catch (err) {
      alert('CSV Format Error: Please follow the protocol schema.');
    }
  };

  return (
    <div className="relative">
      <div className="flex space-x-4 mb-8">
        <button onClick={() => setActiveTab('Academic')} className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${activeTab === 'Academic' ? 'bg-indigo-600 text-white shadow-lg' : 'bg-slate-900 text-slate-500 border border-slate-800'}`}>Academic Matrix</button>
        <button onClick={() => setActiveTab('Support')} className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${activeTab === 'Support' ? 'bg-indigo-600 text-white shadow-lg' : 'bg-slate-900 text-slate-500 border border-slate-800'}`}>Support Operations</button>
      </div>

      <ModuleShell 
        title={`${activeTab} Personnel Protocol`}
        description={`Management and oversight for institutional ${activeTab.toLowerCase()} personnel.`}
        onRemove={removeStaff}
        onBulkUpload={() => setShowBulkForm(true)}
        stats={[
          { label: 'Active Faculty', value: filteredStaff.length, change: '+2', trend: 'up' },
          { label: 'Avg Satisfaction', value: '4.8/5', change: '+0.2', trend: 'up' },
          { label: 'On Shift', value: '100%', change: 'Stable', trend: 'up' },
          { label: 'Payroll Status', value: 'Verified', change: 'Synced', trend: 'up' },
        ]}
        tableHeaders={['ID', 'Name', 'Role', 'Department/Area', 'Monthly Logic', 'Status']}
        tableData={filteredStaff}
      />

      <button 
        onClick={() => setShowAddForm(true)}
        className="fixed bottom-8 right-8 w-14 h-14 bg-indigo-600 rounded-full flex items-center justify-center text-white shadow-2xl hover:scale-110 active:scale-95 transition-all z-50 group"
      >
        <UserPlus size={24} />
      </button>

      <AnimatePresence>
        {showAddForm && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowAddForm(false)} className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-[60]" />
            <motion.div initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} className="fixed right-0 top-0 h-full w-full max-w-md bg-slate-900 border-l border-slate-800 z-[70] shadow-2xl p-8">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-xl font-bold text-white">Manual Personnel Entry</h2>
                <button onClick={() => setShowAddForm(false)} className="p-2 hover:bg-slate-800 rounded-lg text-slate-400"><X size={20} /></button>
              </div>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Legal Identity Name</label>
                  <input required value={newStaff.name} onChange={(e) => setNewStaff({...newStaff, name: e.target.value})} className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-white" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Active Role</label>
                  <select value={newStaff.role} onChange={(e) => setNewStaff({...newStaff, role: e.target.value})} className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-white">
                    <option value="Teacher">Academic Teacher</option>
                    <option value="Worker">Support Worker</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Department/Sector</label>
                  <input required value={newStaff.department} onChange={(e) => setNewStaff({...newStaff, department: e.target.value})} className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-white" />
                </div>
                <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-4 rounded-xl mt-8">Authorize Recruitment</button>
              </form>
            </motion.div>
          </>
        )}

        {showBulkForm && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowBulkForm(false)} className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-[60]" />
            <motion.div initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} className="fixed bottom-0 left-0 right-0 h-[80vh] bg-slate-950 border-t border-slate-800 z-[70] shadow-2xl p-8 flex flex-col">
              <div className="flex items-center justify-between mb-8 max-w-5xl mx-auto w-full">
                <div>
                  <h2 className="text-2xl font-black text-white">Institutional Staff Onboarding</h2>
                  <p className="text-slate-500 text-sm mt-1 uppercase tracking-widest font-bold">Standard CSV Data Injection Protocol</p>
                </div>
                <button onClick={() => setShowBulkForm(false)} className="p-3 bg-slate-900 rounded-2xl text-slate-400 hover:text-white transition-all"><X size={24} /></button>
              </div>

              <div className="flex-1 max-w-5xl mx-auto w-full grid grid-cols-1 lg:grid-cols-3 gap-8 overflow-hidden">
                <div className="lg:col-span-1 space-y-6">
                   <div className="p-6 bg-slate-900 border border-slate-800 rounded-3xl">
                      <div className="flex items-center text-indigo-400 mb-4">
                        <FileText size={20} className="mr-2" />
                        <h3 className="font-bold">Protocol Schema</h3>
                      </div>
                      <code className="text-[10px] text-slate-400 block bg-slate-950 p-4 rounded-xl leading-relaxed whitespace-pre font-mono">
                        Name, Role, Dept, Salary<br/>
                        Sarah Smith, Teacher, Science, 4500<br/>
                        Mike Ross, Worker, Security, 2500
                      </code>
                   </div>
                   <div className="p-6 bg-emerald-600/10 border border-emerald-500/20 rounded-3xl flex items-start">
                      <ShieldCheck size={20} className="text-emerald-500 mr-3 flex-shrink-0" />
                      <p className="text-xs text-slate-400 leading-relaxed">
                        Bulk recruitment protocols are processed via the Layer 4 logic engine to ensure payroll integrity.
                      </p>
                   </div>
                </div>

                <div className="lg:col-span-2 flex flex-col space-y-4">
                  <textarea 
                    value={csvText}
                    onChange={(e) => setCsvText(e.target.value)}
                    placeholder="Paste CSV data here..."
                    className="flex-1 w-full bg-slate-900 border border-slate-800 rounded-3xl p-6 text-sm text-white font-mono placeholder:text-slate-700 focus:outline-none focus:border-indigo-500/50 transition-all resize-none"
                  />
                  <button 
                    onClick={handleBulkSubmit}
                    disabled={!csvText.trim()}
                    className="w-full bg-emerald-600 hover:bg-emerald-500 disabled:opacity-30 disabled:cursor-not-allowed text-white font-black py-5 rounded-3xl shadow-xl shadow-emerald-600/20 transition-all flex items-center justify-center uppercase tracking-widest"
                  >
                    <UploadCloud size={20} className="mr-3" />
                    Authorize Staff Injection
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default StaffManagement;
