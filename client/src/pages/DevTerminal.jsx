import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useManagementStore } from '../services/managementStore';
import { 
  Terminal, Activity, Cpu, 
  Database, Network, Server,
  AlertCircle, CheckCircle2, RefreshCw
} from 'lucide-react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer 
} from 'recharts';

const DevTerminal = () => {
  const { infrastructure } = useManagementStore();
  const [logs, setLogs] = useState([
    '[SYSTEM] Initializing telemetry link to multi-tenant nodes...',
    '[SUCCESS] Handshake with database cluster established (Latency: 12ms)',
    '[INFO] Worker threads scaled up to handle peak load across US-East.',
    '[SYSTEM] Root validation complete. Access granted.'
  ]);

  // Simulated live chart data
  const [cpuData, setCpuData] = useState(
    Array.from({ length: 20 }, (_, i) => ({ time: i, load: Math.floor(Math.random() * 30) + 10 }))
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setCpuData(current => {
        const newData = [...current.slice(1)];
        newData.push({ time: current[current.length - 1].time + 1, load: Math.floor(Math.random() * 40) + 15 });
        return newData;
      });
      
      // Simulate random system events
      if (Math.random() > 0.8) {
        setLogs(prev => [
            `[MONITOR] Node health verified. Current active threads: ${Math.floor(Math.random() * 50) + 100}`, 
            ...prev.slice(0, 7)
        ]);
      }
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const metrics = [
    { label: 'CPU Cluster Load', value: infrastructure.cpuLoad, icon: Cpu, color: 'text-indigo-400' },
    { label: 'Memory Allocation', value: infrastructure.ramUsage, icon: Database, color: 'text-emerald-400' },
    { label: 'Global API Latency', value: infrastructure.apiLatency, icon: Network, color: 'text-amber-400' },
    { label: 'Ecosystem Uptime', value: infrastructure.uptime, icon: Activity, color: 'text-rose-400' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-white tracking-tighter italic">Infrastructure Node<span className="text-emerald-500">_</span></h1>
          <p className="text-slate-500 text-sm font-bold uppercase tracking-widest mt-1">Super Admin Root Access Telemetry</p>
        </div>
        <div className="flex items-center space-x-3 bg-slate-900 border border-slate-800 p-2 rounded-2xl shadow-inner">
           <div className="flex items-center px-4 space-x-2">
             <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
             <span className="text-[10px] text-emerald-500 font-black uppercase tracking-widest">Live Sync</span>
           </div>
           <button className="p-2 bg-slate-950 border border-slate-800 text-slate-400 rounded-xl hover:text-white hover:bg-slate-800 transition-all">
             <RefreshCw size={16} />
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, i) => (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            key={i} 
            className="bg-slate-900 border border-slate-800 p-6 rounded-[2rem] shadow-2xl relative overflow-hidden"
          >
             <div className="flex items-center justify-between mb-4 relative z-10">
                <div className={`p-2 border border-slate-800 rounded-lg bg-slate-950 ${metric.color}`}>
                   <metric.icon size={18} />
                </div>
                <CheckCircle2 size={16} className="text-emerald-500 opacity-50" />
             </div>
             <div className="relative z-10">
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">{metric.label}</p>
                <h3 className="text-2xl font-black text-white tracking-tighter font-mono">{metric.value}</h3>
             </div>
             
             {/* Background glow */}
             <div className="absolute -bottom-6 -right-6 opacity-10 pointer-events-none">
                <metric.icon size={100} className={metric.color} />
             </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Real-time Graph Matrix */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 p-8 rounded-[2.5rem] shadow-3xl">
           <div className="flex items-center justify-between mb-8">
              <div>
                 <h3 className="text-xl font-black text-white flex items-center tracking-tighter">
                    <Activity className="mr-3 text-emerald-500" size={20} />
                    Processing Load Matrix
                 </h3>
                 <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mt-1">Cross-cluster CPU utilization</p>
              </div>
           </div>
           
           <div className="h-[300px] w-full bg-slate-950/50 rounded-2xl border border-slate-800 p-4">
             <ResponsiveContainer width="100%" height="100%">
                <LineChart data={cpuData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                  <YAxis stroke="#475569" fontSize={10} axisLine={false} tickLine={false} domain={[0, 100]} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#020617', border: '1px solid #1e293b', borderRadius: '12px' }}
                    itemStyle={{ color: '#10b981', fontWeight: 'bold' }}
                    labelStyle={{ display: 'none' }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="load" 
                    stroke="#10b981" 
                    strokeWidth={3} 
                    dot={false}
                    isAnimationActive={false}
                  />
                </LineChart>
             </ResponsiveContainer>
           </div>
        </div>

        {/* Console Readout */}
        <div className="bg-slate-950 border border-slate-800 p-6 rounded-[2.5rem] shadow-3xl flex flex-col font-mono relative overflow-hidden">
           <div className="flex items-center space-x-2 mb-6 p-4 bg-slate-900/80 border border-slate-800 rounded-2xl absolute top-4 left-4 right-4 z-10 backdrop-blur-md">
              <Terminal className="text-slate-500" size={16} />
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Root Console / TTY1</span>
           </div>
           
           <div className="flex-1 mt-16 overflow-y-auto pr-2 space-y-3 custom-scrollbar text-xs">
              {logs.map((log, i) => (
                <motion.div 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  key={i} 
                  className={`leading-relaxed ${
                    log.includes('[SUCCESS]') ? 'text-emerald-400' :
                    log.includes('[ERROR]') ? 'text-rose-400' :
                    log.includes('[SYSTEM]') ? 'text-indigo-400' :
                    'text-slate-400'
                  }`}
                >
                   {log}
                </motion.div>
              ))}
              <div className="flex space-x-2 animate-pulse mt-4">
                 <span className="text-emerald-500">root@schoolinger:~#</span>
                 <span className="w-2 h-4 bg-slate-400 block" />
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default DevTerminal;
