import React from 'react';
import { motion } from 'framer-motion';
import { 
  Building, CreditCard, Shield, 
  TrendingUp, ArrowUpRight, ArrowDownRight,
  Zap, Globe, Activity, Terminal
} from 'lucide-react';
import { 
  AreaChart, Area, XAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer 
} from 'recharts';
import { useManagementStore } from '../services/managementStore';

const SuperAdminDashboard = () => {
  const { onboardedSchools, saasStats } = useManagementStore();
  
  const mrr = onboardedSchools.reduce((acc, s) => acc + s.mrr, 0);

  const stats = [
    { label: 'Ecosystem Nodes', value: onboardedSchools.length, change: '+2', trend: 'up', icon: Building, color: 'text-indigo-400', bg: 'bg-indigo-400/10' },
    { label: 'Annual Proj. Yield', value: `$${(mrr * 12).toLocaleString()}`, change: '+12%', trend: 'up', icon: TrendingUp, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
    { label: 'Platform Students', value: onboardedSchools.reduce((acc, s) => acc + s.students, 0).toLocaleString(), change: '+840', trend: 'up', icon: Globe, color: 'text-amber-500', bg: 'bg-amber-500/10' },
    { label: 'System Integrity', value: '99.98%', change: 'Nominal', trend: 'up', icon: Shield, color: 'text-rose-500', bg: 'bg-rose-500/10' },
  ];

  const ecosystemFlow = [
    { name: 'Jan', revenue: 1200, schools: 5 },
    { name: 'Feb', revenue: 2400, schools: 9 },
    { name: 'Mar', revenue: 4800, schools: 12 },
    { name: 'Apr', revenue: 6200, schools: 15 },
    { name: 'May', revenue: 8400, schools: 22 },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-white tracking-tighter italic">Ecosystem Master Control<span className="text-rose-500">.</span></h1>
          <p className="text-slate-500 text-sm font-bold uppercase tracking-widest mt-1">Multi-Tenant Global Infrastructure Panel</p>
        </div>
        <div className="flex items-center space-x-3 bg-slate-900 border border-slate-800 p-2 rounded-2xl">
          <div className="p-2 bg-rose-500/20 text-rose-500 rounded-xl">
            <Terminal size={20} />
          </div>
          <div className="pr-4">
            <p className="text-[10px] text-slate-500 font-black uppercase tracking-wider leading-none mb-1">Root Session</p>
            <p className="text-sm font-bold text-white italic">Protocol v2.5-Stable</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            key={i} 
            className="bg-slate-900 border border-slate-800 p-6 rounded-[2.5rem] shadow-2xl group hover:border-slate-700 transition-all relative overflow-hidden"
          >
            <div className="flex justify-between items-start mb-4">
              <div className={`p-4 rounded-2xl ${stat.bg} ${stat.color} border border-white/5`}>
                <stat.icon size={26} />
              </div>
              <div className={`flex items-center space-x-1 text-[10px] font-black px-3 py-1.5 rounded-full ${stat.trend === 'up' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'}`}>
                <ArrowUpRight size={12} />
                <span>{stat.change}</span>
              </div>
            </div>
            <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest mb-1">{stat.label}</p>
            <h3 className="text-3xl font-black text-white tracking-tighter">{stat.value}</h3>
            
            <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none group-hover:scale-110 transition-transform">
               <stat.icon size={80} />
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 p-10 rounded-[3rem] shadow-3xl relative overflow-hidden group">
           <div className="flex items-center justify-between mb-10">
              <div>
                <h3 className="text-2xl font-black text-white tracking-tighter italic">Ecosystem Influx Flow</h3>
                <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mt-1">SaaS MRR vs Institution Scaling Correlation</p>
              </div>
              <div className="bg-slate-950 p-2 rounded-2xl border border-slate-800 flex space-x-1">
                 <button className="px-4 py-1.5 bg-rose-600 text-white text-[10px] font-black uppercase tracking-widest rounded-xl transition-all shadow-lg shadow-rose-600/20">Real-time</button>
                 <button className="px-4 py-1.5 text-slate-500 text-[10px] font-black uppercase tracking-widest rounded-xl hover:text-white transition-all">Historical</button>
              </div>
           </div>
           
           <div className="h-[400px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={ecosystemFlow}>
                <defs>
                  <linearGradient id="colorEcosystem" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#f43f5e" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} strokeOpacity={0.5} />
                <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#020617', border: '1px solid #1e293b', borderRadius: '24px', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)' }}
                  itemStyle={{ color: '#fff' }}
                  labelStyle={{ color: '#64748b', fontWeight: '900', textTransform: 'uppercase', fontSize: '10px' }}
                />
                <Area type="monotone" dataKey="revenue" stroke="#f43f5e" strokeWidth={5} fillOpacity={1} fill="url(#colorEcosystem)" />
              </AreaChart>
            </ResponsiveContainer>
           </div>
        </div>

        <div className="space-y-8">
           {/* Node Health Matrix */}
           <div className="bg-slate-900 border border-slate-800 p-8 rounded-[3rem] shadow-3xl">
              <h3 className="text-xl font-black text-white tracking-tighter mb-8 flex items-center">
                 <Activity className="mr-3 text-emerald-500" size={24} />
                 Infrastructure Health
              </h3>
              <div className="space-y-6">
                 {onboardedSchools.slice(0, 3).map((node, i) => (
                   <div key={i} className="space-y-3">
                      <div className="flex justify-between items-center">
                         <p className="text-xs font-black text-white tracking-tight uppercase italic">{node.name}</p>
                         <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">Stable Node</span>
                      </div>
                      <div className="w-full h-2 bg-slate-950 rounded-full border border-slate-800 overflow-hidden p-0.5">
                         <div className="h-full bg-emerald-500 rounded-full" style={{ width: '92%' }} />
                      </div>
                      <div className="flex justify-between text-[10px] font-black text-slate-600 uppercase tracking-[0.2em]">
                         <span>Load: 2.4s</span>
                         <span>Latency: 12ms</span>
                      </div>
                   </div>
                 ))}
              </div>
              <button className="w-full mt-10 py-4 bg-slate-950 border border-slate-800 text-slate-500 text-[10px] font-black uppercase tracking-widest rounded-2xl hover:text-white hover:border-slate-600 transition-all">Launch Multi-Cluster Audit</button>
           </div>

           {/* Quick Terminal Shortcut */}
           <div className="bg-emerald-600/10 border border-emerald-500/20 p-8 rounded-[2.5rem] flex items-center group cursor-pointer hover:bg-emerald-600/20 transition-all shadow-2xl shadow-emerald-600/5">
              <div className="p-4 bg-emerald-600 text-white rounded-2xl mr-6 shadow-xl shadow-emerald-600/20 group-hover:rotate-12 transition-transform">
                 <Zap size={28} />
              </div>
              <div>
                 <h4 className="text-white font-black tracking-tight">Rapid Deployment</h4>
                 <p className="text-[10px] font-black text-emerald-500 uppercase tracking-widest mt-1">Zero-downtime node clone</p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default SuperAdminDashboard;
