import React, { useState } from 'react';
import { useManagementStore } from '../services/managementStore';
import ModuleShell from '../components/ModuleShell';
import { motion, AnimatePresence } from 'framer-motion';
import { X, BookOpen, Upload, FileText, CheckCircle } from 'lucide-react';

const LMSManagement = () => {
  const [activeTab, setActiveTab] = useState('Assignments');
  const [showForm, setShowForm] = useState(false);
  
  const lmsData = {
    Assignments: [
      { id: 'ASN-01', title: 'Calculus Week 3', subject: 'Math', deadline: '2024-03-20', submissions: '42/45' },
      { id: 'ASN-02', title: 'Photosynthesis Lab', subject: 'Science', deadline: '2024-03-18', submissions: '38/45' },
    ],
    Content: [
      { id: 'CONT-1', title: 'Ancient Rome PDF', type: 'Document', grade: '9th', size: '2.4 MB' },
      { id: 'CONT-2', title: 'Java Basics Video', type: 'Video', grade: '10th', size: '45 MB' },
    ]
  };

  return (
    <div className="relative">
      <div className="flex space-x-4 mb-8">
        <button onClick={() => setActiveTab('Assignments')} className={`px-6 py-2 rounded-xl text-sm font-bold transition-all flex items-center ${activeTab === 'Assignments' ? 'bg-indigo-600 text-white shadow-lg' : 'bg-slate-900 text-slate-500 border border-slate-800'}`}>
          <FileText size={18} className="mr-2" /> Academic Tasks
        </button>
        <button onClick={() => setActiveTab('Content')} className={`px-6 py-2 rounded-xl text-sm font-bold transition-all flex items-center ${activeTab === 'Content' ? 'bg-indigo-600 text-white shadow-lg' : 'bg-slate-900 text-slate-500 border border-slate-800'}`}>
          <BookOpen size={18} className="mr-2" /> Digital Repository
        </button>
      </div>

      <ModuleShell 
        title={activeTab === 'Assignments' ? 'Assignment Protocol' : 'Digital Resource Repository'}
        description={`Manage institutional ${activeTab.toLowerCase()} and digital learning assets.`}
        stats={[
          { label: `Total ${activeTab}`, value: lmsData[activeTab].length, change: '0', trend: 'up' },
          { label: 'Cloud Integrity', value: '100%', change: 'Active', trend: 'up' },
          { label: 'Daily Interaction', value: '842', change: '+12%', trend: 'up' },
          { label: 'Storage Usage', value: '42.2 GB', change: 'Optimal', trend: 'up' },
        ]}
        tableHeaders={activeTab === 'Assignments' ? ['ID', 'Title', 'Subject', 'Deadline', 'Submissions'] : ['ID', 'Resource Title', 'Type', 'Grade', 'Size']}
        tableData={lmsData[activeTab]}
      />

      <button onClick={() => setShowForm(true)} className="fixed bottom-8 right-8 w-14 h-14 bg-indigo-600 rounded-full flex items-center justify-center text-white shadow-2xl hover:scale-110 active:scale-95 transition-all z-50 group">
        <Upload size={24} />
      </button>

      <AnimatePresence>
        {showForm && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowForm(false)} className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-[60]" />
            <motion.div initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} className="fixed right-0 top-0 h-full w-full max-w-md bg-slate-900 border-l border-slate-800 z-[70] shadow-2xl p-8">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-xl font-bold text-white">Upload Digital Asset</h2>
                <button onClick={() => setShowForm(false)} className="p-2 hover:bg-slate-800 rounded-lg text-slate-400"><X size={20} /></button>
              </div>
              <div className="border-2 border-dashed border-slate-800 rounded-3xl h-64 flex flex-col items-center justify-center p-8 text-center group hover:border-indigo-600 transition-colors cursor-pointer">
                 <div className="p-4 bg-indigo-600/10 text-indigo-500 rounded-full mb-4 group-hover:scale-110 transition-transform">
                   <Upload size={32} />
                 </div>
                 <p className="text-white font-bold">Drag & Drop Protocol File</p>
                 <p className="text-slate-500 text-[10px] mt-2 uppercase tracking-widest font-black">PDF, MP4, or DOCX (Max 100MB)</p>
              </div>
              <div className="mt-8 space-y-4">
                 <button className="w-full py-4 bg-indigo-600 text-white font-bold rounded-2xl shadow-lg flex items-center justify-center">
                   <CheckCircle size={18} className="mr-2" />
                   Authorize Upload
                 </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default LMSManagement;
