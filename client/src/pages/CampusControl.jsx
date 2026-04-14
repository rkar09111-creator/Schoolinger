import React from 'react';
import { useManagementStore } from '../services/managementStore';
import ModuleShell from '../components/ModuleShell';
import { motion } from 'framer-motion';
import { Shield, Zap, Server, Wifi, Thermometer, Cpu, CheckCircle, ShieldCheck } from 'lucide-react';

const CampusControl = () => {
  const { campusNodes } = useManagementStore();

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <ModuleShell 
        title="Institutional Campus Protocol"
        description="Real-time monitoring and control for physical infrastructure and digital nodes."
        stats={[
          { label: 'Cloud Buffer', value: 'Stable', change: '99.9%', trend: 'up' },
          { label: 'Active Power', value: 'Grid-1', change: 'Nominal', trend: 'up' },
          { label: 'Security Nodes', value: '42/42', change: 'Online', trend: 'up' },
          { label: 'Sync Status', value: 'Live', change: 'Verified', trend: 'up' },
        ]}
        tableHeaders={['Node ID', 'Infrastructure Node', 'Protocol Status', 'Intelligence Metric', 'Load']}
        tableData={campusNodes.map(n => ({
          id: n.id,
          name: n.name,
          status: (
            <div className="px-2 py-1 rounded-lg border border-emerald-500/20 bg-emerald-500/10 text-emerald-500 text-[10px] font-black inline-flex items-center">
               <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse mr-2" />
               {n.status.toUpperCase()}
            </div>
          ),
          metric: n.temp || `${n.devices} Devices`,
          load: (
            <div className="flex items-center">
              <div className="flex-1 h-1 bg-slate-800 rounded-full mr-3 min-w-[60px]">
                <div className="h-full bg-indigo-500" style={{ width: n.load }} />
              </div>
              <span className="text-[10px] font-bold text-slate-400">{n.load}</span>
            </div>
          )
        }))}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { icon: Server, title: 'Server Integrity', status: 'Stable', color: 'text-indigo-400' },
          { icon: Shield, title: 'Physical Security', status: 'Locked', color: 'text-emerald-400' },
          { icon: zap => <Zap size={24} />, title: 'Energy Matrix', status: 'Primary', color: 'text-amber-400' }
        ].map((item, i) => (
          <div key={i} className="bg-slate-900 border border-slate-800 p-8 rounded-[2.5rem] shadow-2xl group hover:border-slate-700 transition-all text-center">
             <div className={`mx-auto p-4 bg-slate-950 border border-slate-800 rounded-2xl mb-6 flex items-center justify-center ${item.color}`}>
                {typeof item.icon === 'function' ? item.icon() : <item.icon size={24} />}
             </div>
             <h3 className="text-white font-bold mb-1">{item.title}</h3>
             <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">{item.status}</p>
          </div>
        ))}
      </div>

      <div className="p-8 bg-indigo-600/10 border border-indigo-500/20 rounded-[2.5rem] flex flex-col md:flex-row items-center justify-between gap-6 overflow-hidden relative">
         <div className="absolute top-0 right-0 p-8 opacity-10 rotate-12 pointer-events-none">
            <Cpu size={120} />
         </div>
         <div className="flex items-center">
            <div className="p-3 bg-indigo-600 text-white rounded-2xl mr-6 shadow-xl shadow-indigo-600/30">
               <ShieldCheck size={32} />
            </div>
            <div>
               <h3 className="text-xl font-bold text-white">Institutional Life-Support Protocol</h3>
               <p className="text-slate-400 text-sm max-w-lg mt-1">
                 All campus infrastructure nodes are currently operating within nominal parameters. 
                 The central core is synchronized with the global management hub.
               </p>
            </div>
         </div>
         <button className="px-8 py-3 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-black uppercase tracking-widest rounded-xl transition-all shadow-lg shadow-indigo-600/20">System Audit</button>
      </div>
    </div>
  );
};

export default CampusControl;
