import React from 'react';
import { useManagementStore } from '../services/managementStore';
import ModuleShell from '../components/ModuleShell';
import { motion } from 'framer-motion';
import { Calendar, FileText, CheckCircle, Clock, Search, BookOpen } from 'lucide-react';

const ExamMatrix = () => {
  const { exams } = useManagementStore();

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <ModuleShell 
        title="Institutional Examination Protocol"
        description="Lifecycle tracking for academic assessments, scheduling, and result synchronization."
        stats={[
          { label: 'Active Exams', value: exams.filter(e => e.status === 'Active').length, change: 'Stable', trend: 'up' },
          { label: 'Total Assessments', value: exams.length, change: '+4', trend: 'up' },
          { label: 'Compliance Level', value: '100%', change: 'Optimal', trend: 'up' },
          { label: 'Cloud Sync', value: 'Ready', change: 'Synced', trend: 'up' },
        ]}
        tableHeaders={['Protocol ID', 'Assessment Title', 'Target Grade', 'Schedule Date', 'Intelligence Status', 'Action']}
        tableData={exams.map(e => ({
          id: e.id,
          title: e.title,
          grade: e.grade,
          date: e.date,
          status: (
            <div className={`px-2 py-1 rounded-lg border text-[10px] font-black inline-flex items-center ${
              e.status === 'Active' ? 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20' : 'text-slate-400 bg-slate-900 border-slate-800'
            }`}>
              {e.status.toUpperCase()}
            </div>
          ),
          action: <button className="text-indigo-400 hover:text-white text-xs font-bold uppercase tracking-widest transition-colors flex items-center"><FileText size={14} className="mr-2" /> Sync Marks</button>
        }))}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 p-8 rounded-[2.5rem] shadow-2xl overflow-hidden relative group">
           <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-bold text-white">Assessment Timeline</h3>
              <Calendar className="text-indigo-400" size={24} />
           </div>
           
           <div className="space-y-6">
              {[...exams].reverse().map((e, idx) => (
                 <div key={e.id} className="relative pl-8 border-l border-slate-800 pb-6 last:pb-0">
                    <div className="absolute left-[-5px] top-0 w-[9px] h-[9px] bg-indigo-500 rounded-full shadow-[0_0_10px_rgba(79,70,229,0.5)]" />
                    <div className="bg-slate-950 border border-slate-800 p-5 rounded-2xl group hover:border-indigo-500/30 transition-all">
                       <div className="flex justify-between items-start mb-2">
                          <h4 className="text-sm font-bold text-white">{e.title}</h4>
                          <span className="text-[10px] text-slate-500 font-black uppercase tracking-widest">{e.date}</span>
                       </div>
                       <p className="text-xs text-slate-500">Target Candidate Matrix: <span className="text-indigo-400 font-bold">{e.grade}</span></p>
                    </div>
                 </div>
              ))}
           </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-8 rounded-[2.5rem] shadow-2xl flex flex-col justify-center items-center text-center group">
           <div className="p-6 bg-indigo-500/10 text-indigo-400 rounded-full mb-6 group-hover:scale-110 transition-transform">
              <BookOpen size={48} />
           </div>
           <h3 className="text-xl font-black text-white mb-2">Initialize Protocol</h3>
           <p className="text-slate-500 text-xs max-w-xs mb-8">Deploy a new assessment protocol across selected academic sections.</p>
           <button className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-black rounded-2xl transition-all shadow-xl shadow-indigo-600/20 uppercase tracking-widest">Deploy Assessment</button>
        </div>
      </div>
    </div>
  );
};

export default ExamMatrix;
