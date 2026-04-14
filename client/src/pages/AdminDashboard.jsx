import React from 'react';
import { motion } from 'framer-motion';
import { useManagementStore } from '../services/managementStore';
import { 
  Users, Landmark, Settings, 
  ShieldCheck, TrendingUp, UserPlus,
  ArrowUpRight, BarChart3, PieChart
} from 'lucide-react';

const AdminDashboard = () => {
  const { currentUser } = useManagementStore();

  const stats = [
    { label: 'Total Enrollment', value: '1,240', change: '+4.2%', icon: Users, color: 'text-indigo-400' },
    { label: 'Revenue (MTD)', value: '$54.2K', change: '+12%', icon: Landmark, color: 'text-emerald-400' },
    { label: 'System Health', value: 'Stable', change: '99.9%', icon: ShieldCheck, color: 'text-amber-400' },
    { label: 'Active Staff', value: '82', change: '0', icon: BarChart3, color: 'text-rose-400' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-white tracking-tighter italic">Institutional Control Center<span className="text-indigo-500">.</span></h1>
          <p className="text-slate-500 text-sm font-bold uppercase tracking-widest mt-1">Management Node Interface // {currentUser?.name}</p>
        </div>
        <div className="flex items-center space-x-3 bg-slate-900 border border-slate-800 p-2 rounded-2xl shadow-inner">
          <button className="px-4 py-2 bg-indigo-600 text-white text-[10px] font-black uppercase tracking-widest rounded-xl shadow-lg shadow-indigo-600/20">Operational Audit</button>
          <button className="px-4 py-2 text-slate-400 text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-slate-800 transition-all">Config Module</button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            key={i} 
            className="bg-slate-900 border border-slate-800 p-6 rounded-[2rem] shadow-2xl group hover:border-slate-700 transition-all"
          >
            <div className="flex justify-between items-start mb-4">
              <div className={`p-3 bg-slate-950 rounded-xl ${stat.color} border border-slate-800 shadow-inner`}>
                <stat.icon size={22} />
              </div>
              <div className="flex items-center text-[10px] font-black text-emerald-500 space-x-1">
                <TrendingUp size={12} />
                <span>{stat.change}</span>
              </div>
            </div>
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">{stat.label}</p>
            <h3 className="text-2xl font-black text-white tracking-tighter">{stat.value}</h3>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Institutional Growth Chart Placeholder */}
          <div className="bg-slate-900 border border-slate-800 rounded-[2.5rem] p-8 shadow-2xl flex flex-col justify-center min-h-[400px] relative overflow-hidden group">
             <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                <PieChart size={200} />
             </div>
             <div className="mb-8">
                <h3 className="text-xl font-black text-white tracking-tighter">Enrollment Projection Matrix</h3>
                <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mt-1 italic">Academic Year // 2024-2025 Prediction</p>
             </div>
             <div className="flex-1 flex items-end justify-between gap-4 px-4">
                {[45, 62, 85, 42, 95, 75, 88].map((h, i) => (
                   <div key={i} className="flex-1 flex flex-col items-center group/bar">
                      <motion.div 
                        initial={{ height: 0 }}
                        animate={{ height: `${h}%` }}
                        transition={{ delay: i * 0.1, duration: 1 }}
                        className="w-full bg-slate-800 rounded-t-xl relative overflow-hidden group-hover/bar:bg-indigo-600/50 transition-colors"
                      >
                         <div className="absolute inset-0 bg-gradient-to-t from-indigo-600/20 to-transparent opacity-0 group-hover/bar:opacity-100 transition-opacity" />
                      </motion.div>
                      <p className="text-[8px] font-black text-slate-600 mt-4 uppercase">Node {i+1}</p>
                   </div>
                ))}
             </div>
          </div>
        </div>

        <div className="space-y-8">
          {/* Recent Management Actions */}
          <div className="bg-slate-900 border border-slate-800 rounded-[2.5rem] p-8 shadow-2xl">
            <h3 className="text-xl font-black text-white tracking-tighter mb-6">Critical Actions</h3>
            <div className="space-y-4">
               {[
                 { title: 'New Admission Protocol', desc: 'Batch 2024 intake enabled', icon: UserPlus, color: 'text-indigo-400' },
                 { title: 'Financial Audit Report', desc: 'Q1 Institutional balance verified', icon: Landmark, color: 'text-emerald-400' },
                 { title: 'Staff Recruitment', desc: '3 New faculty nodes synchronized', icon: Settings, color: 'text-amber-400' },
               ].map((action, i) => (
                 <div key={i} className="flex items-center space-x-4 p-4 bg-slate-950/50 border border-slate-800 rounded-2xl hover:border-slate-700 transition-all cursor-pointer group">
                    <div className={`p-2 bg-slate-900 rounded-lg ${action.color} border border-slate-800 group-hover:scale-110 transition-transform`}>
                       <action.icon size={18} />
                    </div>
                    <div>
                       <p className="text-white font-bold text-sm tracking-tight">{action.title}</p>
                       <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{action.desc}</p>
                    </div>
                    <ArrowUpRight className="ml-auto text-slate-700 group-hover:text-indigo-500 transition-colors" size={14} />
                 </div>
               ))}
            </div>
            <button className="w-full mt-6 py-3 border border-slate-800 text-slate-400 text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-slate-800 transition-all">Institutional Ledger</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
