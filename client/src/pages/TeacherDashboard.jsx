import React from 'react';
import { motion } from 'framer-motion';
import { useManagementStore } from '../services/managementStore';
import { 
  Users, CheckCircle, ClipboardList, 
  MessageSquare, FileCheck, Calendar,
  ChevronRight, Bell, Zap
} from 'lucide-react';

const TeacherDashboard = () => {
  const { currentUser } = useManagementStore();

  const stats = [
    { label: 'Classes Today', value: '4 Blocks', icon: Calendar, color: 'text-indigo-400' },
    { label: 'Attendance Marked', value: '88%', icon: CheckCircle, color: 'text-emerald-400' },
    { label: 'Pending Grades', value: '12 Items', icon: ClipboardList, color: 'text-amber-400' },
    { label: 'Staff Messages', value: '3 New', icon: MessageSquare, color: 'text-rose-400' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-white tracking-tighter italic">Faculty Operations Hub<span className="text-indigo-500">.</span></h1>
          <p className="text-slate-500 text-sm font-bold uppercase tracking-widest mt-1">Academic Node Controller // {currentUser?.name}</p>
        </div>
        <div className="flex items-center space-x-3 bg-slate-900 border border-slate-800 p-2 rounded-2xl">
          <button className="px-4 py-2 bg-emerald-600 text-white text-[10px] font-black uppercase tracking-widest rounded-xl shadow-lg shadow-emerald-600/20">Mark Attendance</button>
          <button className="px-4 py-2 text-slate-400 text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-slate-800 transition-all">Submit Results</button>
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
            <div className={`p-3 bg-slate-950 rounded-xl w-fit mb-4 ${stat.color} border border-slate-800 shadow-inner`}>
              <stat.icon size={22} />
            </div>
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">{stat.label}</p>
            <h3 className="text-2xl font-black text-white tracking-tighter">{stat.value}</h3>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Active Classes List */}
          <div className="bg-slate-900 border border-slate-800 rounded-[2.5rem] p-8 shadow-2xl">
            <h3 className="text-xl font-black text-white tracking-tighter mb-6">Today's Academic Schedule</h3>
            <div className="space-y-4">
              {[
                { time: '09:00 - 10:30', subject: 'Advanced Physics', grade: '12-A', status: 'Completed', room: 'Lab-4' },
                { time: '11:00 - 12:30', subject: 'Thermodynamics', grade: '11-B', status: 'Active', room: 'Room-102' },
                { time: '01:30 - 03:00', subject: 'Quantum Mechanics', grade: '12-C', status: 'Upcoming', room: 'Main-Aud' },
              ].map((cls, i) => (
                <div key={i} className="flex items-center justify-between p-5 bg-slate-950/50 border border-slate-800 rounded-3xl group hover:border-indigo-500/20 transition-all">
                  <div className="flex items-center space-x-6">
                    <div className="text-center min-w-[100px]">
                      <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest leading-none mb-1">Timeblock</p>
                      <p className="text-sm font-black text-white italic">{cls.time}</p>
                    </div>
                    <div className="h-10 w-px bg-slate-800" />
                    <div>
                      <p className="text-white font-bold leading-none mb-1">{cls.subject} ({cls.grade})</p>
                      <p className="text-[10px] text-indigo-400 font-black uppercase tracking-widest">{cls.room}</p>
                    </div>
                  </div>
                  <div className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border ${
                    cls.status === 'Active' ? 'bg-indigo-600/20 border-indigo-500 text-indigo-400 animate-pulse' : 
                    cls.status === 'Completed' ? 'bg-emerald-600/10 border-emerald-500/30 text-emerald-500' :
                    'bg-slate-800 border-slate-700 text-slate-500'
                  }`}>
                    {cls.status}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-8">
          {/* Correction Queue */}
          <div className="bg-amber-600 rounded-[2.5rem] p-8 shadow-2xl shadow-amber-600/20 text-white relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-6 opacity-20 group-hover:rotate-12 transition-transform">
               <Zap size={80} />
            </div>
            <h3 className="text-xl font-black tracking-tighter mb-6">Evaluation Pipeline</h3>
            <div className="space-y-4">
               {[
                 { task: 'Lab Reports - Physics', count: '14 Pending', priority: 'High' },
                 { task: 'Mid-term Quiz - 11B', count: '28 To Grade', priority: 'Normal' },
               ].map((task, i) => (
                 <div key={i} className="bg-amber-700/50 p-4 rounded-2xl border border-white/10 hover:bg-amber-700 transition-all cursor-pointer">
                    <div className="flex justify-between items-center mb-1">
                       <p className="text-xs font-black uppercase tracking-widest opacity-70">{task.priority} Priority</p>
                       <ChevronRight size={14} />
                    </div>
                    <p className="font-bold text-sm mb-1">{task.task}</p>
                    <p className="text-[10px] font-black uppercase tracking-widest opacity-60">{task.count}</p>
                 </div>
               ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeacherDashboard;
