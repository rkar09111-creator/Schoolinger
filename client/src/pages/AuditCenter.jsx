import React, { useState } from 'react';
import { useIntelligenceStore } from '../services/intelligenceStore';
import ModuleShell from '../components/ModuleShell';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, Download, CheckCircle, Clock, FileWarning, Search, Zap } from 'lucide-react';

const AuditCenter = () => {
  const { reportQueue, queueReport, updateReportProgress } = useIntelligenceStore();
  const [activeTab, setActiveTab] = useState('Active Protocols');

  const startAudit = (title) => {
    const freshId = `AUD-${Date.now()}`;
    queueReport(title);
    
    // Simulate background render phases
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.floor(Math.random() * 15) + 5;
      if (progress >= 100) {
        progress = 100;
        updateReportProgress(freshId, 100, 'Complete');
        clearInterval(interval);
      } else {
        const statuses = ['Processing Cluster', 'Capturing DOM Snapshot', 'Rendering Vector Layers', 'Finalizing Encryption'];
        const status = statuses[Math.floor((progress / 100) * statuses.length)];
        updateReportProgress(freshId, progress, status);
      }
    }, 800);
  };

  const auditHistory = [
    { id: 'AUD-8802', title: 'Financial Q1 Audit', date: '2024-03-10', status: 'Download Ready', size: '4.2 MB' },
    { id: 'AUD-8801', title: 'Staff Performance Matrix', date: '2024-03-08', status: 'Download Ready', size: '1.8 MB' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <ModuleShell 
        title="Institutional Audit & PDF Engine"
        description="Autonomous background report generation using high-fidelity vector snapshots and cloud encryption."
        stats={[
          { label: 'Cloud Buffer', value: 'Active', change: 'Live', trend: 'up' },
          { label: 'Total Assets', value: auditHistory.length + reportQueue.length, change: '+2', trend: 'up' },
          { label: 'Engine Integrity', value: '100%', change: 'Optimal', trend: 'up' },
          { label: 'Vector Sync', value: 'Global', change: 'Ready', trend: 'up' },
        ]}
        tableHeaders={['Protocol ID', 'AssetName', 'Status', 'Transmission Date', 'Action']}
        tableData={[
          ...reportQueue.map(r => ({
            id: r.id,
            name: r.title,
            status: (
              <div className="flex items-center text-indigo-400">
                <Clock size={12} className="mr-2 animate-spin" />
                {r.status} ({r.progress}%)
              </div>
            ),
            date: 'Processing...',
            action: <span className="text-[10px] text-slate-600 font-black uppercase">Background Locked</span>
          })),
          ...auditHistory.map(a => ({
            id: a.id,
            name: a.title,
            status: (
              <div className="flex items-center text-emerald-400">
                <CheckCircle size={12} className="mr-2" />
                {a.status} ({a.size})
              </div>
            ),
            date: a.date,
            action: <button className="text-indigo-400 hover:text-white flex items-center text-xs font-bold uppercase tracking-widest transition-colors"><Download size={14} className="mr-2" /> Sync Asset</button>
          }))
        ]}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 bg-slate-900 border border-slate-800 p-8 rounded-[2.5rem] shadow-2xl relative overflow-hidden group">
           <div className="mb-8">
              <h3 className="text-xl font-bold text-white mb-2">Initialize Report</h3>
              <p className="text-slate-500 text-xs">Trigger institutional logic snapshots</p>
           </div>
           
           <div className="space-y-4">
             <button 
               onClick={() => startAudit('Revenue Matrix Q1')}
               className="w-full p-6 bg-slate-950 border border-slate-800 rounded-3xl hover:border-indigo-500/50 hover:bg-indigo-600/5 transition-all text-left flex justify-between items-center group"
             >
               <div>
                  <h4 className="text-sm font-bold text-white group-hover:text-indigo-400 transition-colors">Digital Revenue Audit</h4>
                  <p className="text-[10px] text-slate-500 mt-1 uppercase font-black">Finance Layer Snapshot</p>
               </div>
               <Zap size={18} className="text-indigo-500/30 group-hover:text-indigo-400 transition-colors" />
             </button>

             <button 
               onClick={() => startAudit('Student Behavior Matrix')}
               className="w-full p-6 bg-slate-950 border border-slate-800 rounded-3xl hover:border-emerald-500/50 hover:bg-emerald-600/5 transition-all text-left flex justify-between items-center group"
             >
               <div>
                  <h4 className="text-sm font-bold text-white group-hover:text-emerald-400 transition-colors">Behavior Intelligence Audit</h4>
                  <p className="text-[10px] text-slate-500 mt-1 uppercase font-black">AI Layer Snapshot</p>
               </div>
               <FileWarning size={18} className="text-emerald-500/30 group-hover:text-emerald-400 transition-colors" />
             </button>
           </div>
        </div>

        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 p-8 rounded-[2.5rem] shadow-2xl overflow-hidden">
           <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-bold text-white">Engine Intelligence Log</h3>
              <div className="p-2 bg-indigo-500/10 text-indigo-400 rounded-xl">
                 <Search size={20} />
              </div>
           </div>
           
           <div className="space-y-4">
             {reportQueue.length === 0 && (
               <div className="py-20 flex flex-col items-center opacity-40">
                 <FileText size={48} className="mb-4 text-slate-600" />
                 <p className="text-sm font-bold text-slate-500">No and active rendering operations</p>
                 <p className="text-[10px] uppercase tracking-widest">Protocol Buffer Empty</p>
               </div>
             )}
             
             {reportQueue.map(r => (
               <div key={r.id} className="p-6 bg-slate-950 rounded-3xl border border-slate-800">
                  <div className="flex justify-between items-center mb-4">
                    <h4 className="text-white font-bold">{r.title}</h4>
                    <span className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">{r.status}</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${r.progress}%` }}
                      className="h-full bg-indigo-600 shadow-[0_0_10px_rgba(79,70,229,0.5)]"
                    />
                  </div>
                  <div className="flex justify-between mt-3">
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Target: Cloud S3</span>
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{r.progress}% Protocol Sink</span>
                  </div>
               </div>
             ))}
           </div>
        </div>
      </div>
    </div>
  );
};

export default AuditCenter;
