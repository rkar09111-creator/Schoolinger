import React, { useEffect } from 'react';
import { useIntelligenceStore } from '../services/intelligenceStore';
import ModuleShell from '../components/ModuleShell';
import { motion, AnimatePresence } from 'framer-motion';
import { BrainCircuit, Activity, AlertTriangle, ShieldCheck, Search } from 'lucide-react';

const WellnessRadar = () => {
  const { wellnessAnalytics, runWellnessScan } = useIntelligenceStore();

  const getRiskColor = (score) => {
    if (score > 70) return 'text-rose-500 bg-rose-500/10 border-rose-500/20';
    if (score > 40) return 'text-amber-500 bg-amber-500/10 border-amber-500/20';
    return 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20';
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <ModuleShell 
        title="AI Wellness Intelligence (NBS-1)"
        description="Autonomous sentiment radar monitoring student mental health and institutional wellness metrics."
        stats={[
          { label: 'AI Risk Engine', value: 'Active', change: 'Live Scan', trend: 'up' },
          { label: 'Global Sentiment', value: 'Optimal', change: '84%', trend: 'up' },
          { label: 'High Risk Nodes', value: wellnessAnalytics.filter(w => w.riskScore > 70).length, change: 'Stable', trend: 'down' },
          { label: 'Last NLP Sink', value: '2 mins ago', change: 'Synced', trend: 'up' },
        ]}
        tableHeaders={['Protocol ID', 'Candidate', 'Sentiment Result', 'Risk Index', 'Last Sink']}
        tableData={wellnessAnalytics.map(w => ({
          id: w.id,
          name: w.student,
          sentiment: w.sentiment,
          risk: (
            <div className={`px-2 py-1 rounded-lg border text-[10px] font-black inline-flex items-center ${getRiskColor(w.riskScore)}`}>
              {w.riskScore > 70 && <AlertTriangle size={10} className="mr-1" />}
              {w.riskScore}% RISK
            </div>
          ),
          date: w.lastScan
        }))}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* NLP Command Terminal */}
        <div className="bg-slate-900 border border-slate-800 p-8 rounded-[2.5rem] shadow-2xl relative overflow-hidden group">
          <div className="absolute -right-4 -top-4 text-indigo-500/5 rotate-12 pointer-events-none">
            <BrainCircuit size={200} />
          </div>
          
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-bold text-white flex items-center">
              <BrainCircuit className="mr-3 text-indigo-400" size={24} />
              NLP Sentiment Scanner
            </h3>
            <span className="p-2 bg-indigo-500/10 text-indigo-400 rounded-xl relative">
              <Activity size={20} className="animate-pulse" />
            </span>
          </div>

          <div className="space-y-6">
            <div className="p-4 bg-slate-950 border border-slate-800 rounded-2xl">
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-4">Select Target for Intelligence Sink</p>
              <div className="grid grid-cols-1 gap-2">
                {wellnessAnalytics.map(w => (
                   <button 
                    key={w.id}
                    onClick={() => runWellnessScan(w.student)}
                    className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-indigo-600/10 border border-transparent hover:border-indigo-500/30 transition-all group"
                   >
                     <div className="flex items-center">
                        <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-[10px] font-bold text-slate-400 mr-3">
                          {w.student.charAt(0)}
                        </div>
                        <span className="text-sm font-bold text-white">{w.student}</span>
                     </div>
                     <Search size={14} className="text-slate-600 group-hover:text-indigo-400" />
                   </button>
                ))}
              </div>
            </div>

            <div className="p-4 bg-indigo-600/10 border border-indigo-500/20 rounded-2xl">
              <h4 className="text-xs font-bold text-indigo-400 mb-2 flex items-center">
                <ShieldCheck size={14} className="mr-2" /> 
                Autonomous Insight
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                The AI Scanner uses NLP to analyze cross-module behavior data and communication sentiment. 
                Bob Marley's risk index is currently <span className="text-white font-bold">Elevated</span> based on "Struggling" sentiment nodes.
              </p>
            </div>
          </div>
        </div>

        {/* Intelligence Heatmap Visualization */}
        <div className="bg-slate-900 border border-slate-800 p-8 rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col">
           <h3 className="text-xl font-bold text-white mb-8">Institutional Wellness Heatmap</h3>
           <div className="flex-1 grid grid-cols-7 gap-2">
             {Array.from({ length: 49 }).map((_, i) => (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.01 }}
                  key={i} 
                  className={`rounded-md cursor-help ${
                    i % 12 === 0 ? 'bg-rose-500/40 shadow-[0_0_10px_rgba(244,63,94,0.3)]' : 
                    i % 7 === 0 ? 'bg-amber-500/30' : 
                    'bg-emerald-500/20'
                  }`}
                  title="Branch Sector Node: Optimal"
                />
             ))}
           </div>
           <div className="mt-8 pt-8 border-t border-slate-800 flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="flex items-center text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                  <div className="w-2 h-2 rounded bg-emerald-500 mr-2" /> Optimal
                </div>
                <div className="flex items-center text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                  <div className="w-2 h-2 rounded bg-rose-500 mr-2" /> Critical
                </div>
              </div>
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Updates dynamically via NBS-4 Core</p>
           </div>
        </div>
      </div>
    </div>
  );
};

export default WellnessRadar;
