import React, { useState } from 'react';
import { useManagementStore } from '../services/managementStore';
import ModuleShell from '../components/ModuleShell';
import { motion, AnimatePresence } from 'framer-motion';
import { X, UserPlus, UploadCloud, AlertCircle, CheckCircle, FileText } from 'lucide-react';
import { parseManagementCSV, STUDENT_CSV_SCHEMA } from '../services/csvParser';

const StudentManagement = () => {
  const { students, addStudent, removeStudent, bulkAddStudents } = useManagementStore();
  const [showAddForm, setShowAddForm] = useState(false);
  const [showBulkForm, setShowBulkForm] = useState(false);
  const [newStudent, setNewStudent] = useState({ name: '', grade: '10-A', contact: '' });
  const [csvText, setCsvText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    addStudent(newStudent);
    setShowAddForm(false);
    setNewStudent({ name: '', grade: '10-A', contact: '' });
  };

  const handleBulkSubmit = (e) => {
    e.preventDefault();
    try {
      const parsed = parseManagementCSV(csvText, STUDENT_CSV_SCHEMA);
      bulkAddStudents(parsed);
      setShowBulkForm(false);
      setCsvText('');
    } catch (err) {
      alert('CSV Format Error: Please follow the protocol schema.');
    }
  };

  return (
    <div className="relative">
      <ModuleShell 
        title="Student Registry Management"
        description="Comprehensive lifecycle control for institutional student nodes."
        onRemove={removeStudent}
        onBulkUpload={() => setShowBulkForm(true)}
        stats={[
          { label: 'Verified Residents', value: students.length, change: '+12', trend: 'up' },
          { label: 'Attendance Mean', value: '94.2%', change: '+1.2%', trend: 'up' },
          { label: 'Active Pipeline', value: '42%', change: '+5%', trend: 'up' },
          { label: 'System Health', value: '100%', change: 'Stable', trend: 'up' },
        ]}
        tableHeaders={['ID', 'Full Name', 'Grade Node', 'Protocol Contact', 'Sync %', 'Status', 'Balance']}
        tableData={students}
      />

      {/* Manual Entry Button */}
      <button 
        onClick={() => setShowAddForm(true)}
        className="fixed bottom-8 right-8 w-14 h-14 bg-indigo-600 rounded-full flex items-center justify-center text-white shadow-2xl hover:scale-110 active:scale-95 transition-all z-50 group"
      >
        <UserPlus size={24} />
      </button>

      <AnimatePresence>
        {/* Manual Form Overlay */}
        {showAddForm && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowAddForm(false)} className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-[60]" />
            <motion.div initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} className="fixed right-0 top-0 h-full w-full max-w-md bg-slate-900 border-l border-slate-800 z-[70] shadow-2xl p-8">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-xl font-bold text-white">Manual Core Entry</h2>
                <button onClick={() => setShowAddForm(false)} className="p-2 hover:bg-slate-800 rounded-lg text-slate-400"><X size={20} /></button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Full Identity Name</label>
                  <input required value={newStudent.name} onChange={(e) => setNewStudent({...newStudent, name: e.target.value})} className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-white" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Academic Grade Cluster</label>
                  <select value={newStudent.grade} onChange={(e) => setNewStudent({...newStudent, grade: e.target.value})} className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-white">
                    <option>10-A</option>
                    <option>09-B</option>
                    <option>12-Active</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Protocol Contact</label>
                  <input required value={newStudent.contact} onChange={(e) => setNewStudent({...newStudent, contact: e.target.value})} className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-white" />
                </div>
                <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-4 rounded-xl mt-8 transition-all">Publish student node</button>
              </form>
            </motion.div>
          </>
        )}

        {/* Bulk Upload Overlay */}
        {showBulkForm && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowBulkForm(false)} className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-[60]" />
            <motion.div initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} className="fixed bottom-0 left-0 right-0 h-[80vh] bg-slate-950 border-t border-slate-800 z-[70] shadow-2xl p-8 flex flex-col">
              <div className="flex items-center justify-between mb-8 max-w-5xl mx-auto w-full">
                <div>
                  <h2 className="text-2xl font-black text-white">Institutional Bulk Onboarding</h2>
                  <p className="text-slate-500 text-sm mt-1 uppercase tracking-widest font-bold">Standard CSV Data Injection Protocol</p>
                </div>
                <button onClick={() => setShowBulkForm(false)} className="p-3 bg-slate-900 rounded-2xl text-slate-400 hover:text-white transition-all"><X size={24} /></button>
              </div>

              <div className="flex-1 max-w-5xl mx-auto w-full grid grid-cols-1 lg:grid-cols-3 gap-8 overflow-hidden">
                <div className="lg:col-span-1 space-y-6">
                   <div className="p-6 bg-slate-900 border border-slate-800 rounded-3xl">
                      <div className="flex items-center text-indigo-400 mb-4">
                        <FileText size={20} className="mr-2" />
                        <h3 className="font-bold">Required Schema</h3>
                      </div>
                      <code className="text-[10px] text-slate-400 block bg-slate-950 p-4 rounded-xl leading-relaxed whitespace-pre font-mono">
                        Name, Grade, Phone, DueBalance<br/>
                        John Doe, 10-A, 1234567, 500<br/>
                        Jane Smith, 12th, 9876543, 0
                      </code>
                   </div>
                   <div className="p-6 bg-indigo-600/10 border border-indigo-500/20 rounded-3xl flex items-start">
                      <AlertCircle size={20} className="text-indigo-400 mr-3 flex-shrink-0" />
                      <p className="text-xs text-slate-400 leading-relaxed">
                        The ingestion protocol automatically creates unique system IDs and initializes attendance matrices for all imported nodes.
                      </p>
                   </div>
                </div>

                <div className="lg:col-span-2 flex flex-col space-y-4">
                  <textarea 
                    value={csvText}
                    onChange={(e) => setCsvText(e.target.value)}
                    placeholder="Paste CSV data here or enter manually..."
                    className="flex-1 w-full bg-slate-900 border border-slate-800 rounded-3xl p-6 text-sm text-white font-mono placeholder:text-slate-700 focus:outline-none focus:border-indigo-500/50 transition-all resize-none"
                  />
                  <button 
                    onClick={handleBulkSubmit}
                    disabled={!csvText.trim()}
                    className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-30 disabled:cursor-not-allowed text-white font-black py-5 rounded-3xl shadow-xl shadow-indigo-600/20 transition-all flex items-center justify-center uppercase tracking-widest"
                  >
                    <UploadCloud size={20} className="mr-3" />
                    Authorize Multi-Node Ingestion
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

export default StudentManagement;
