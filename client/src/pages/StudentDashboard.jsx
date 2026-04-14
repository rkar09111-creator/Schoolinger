import React from 'react';
import { motion } from 'framer-motion';
import { useManagementStore } from '../services/managementStore';
import { 
  GraduationCap, BookOpen, Clock, 
  Award, TrendingUp, Calendar, 
  Bell, FileText, CheckCircle
} from 'lucide-react';

const StudentDashboard = () => {
  const { currentUser, students } = useManagementStore();
  
  // Simulated student data for the logged-in user
  const studentData = students.find(s => s.name === currentUser?.name) || students[0];

  const stats = [
    { label: 'Attendance Streak', value: '12 Days', icon: CheckCircle, color: 'text-emerald-400' },
    { label: 'Global Rank', value: '#4', icon: Award, color: 'text-amber-400' },
    { label: 'GPA Metric', value: '3.8/4.0', icon: TrendingUp, color: 'text-indigo-400' },
    { label: 'Due Library', value: '2 Overdue', icon: BookOpen, color: 'text-rose-400' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-white tracking-tighter italic">Student Node Portal<span className="text-indigo-500">.</span></h1>
          <p className="text-slate-500 text-sm font-bold uppercase tracking-widest mt-1">Institutional Academic Interface // {currentUser?.name}</p>
        </div>
        <div className="flex items-center space-x-3 bg-slate-900 border border-slate-800 p-2 rounded-2xl">
          <button className="px-4 py-2 bg-indigo-600 text-white text-[10px] font-black uppercase tracking-widest rounded-xl shadow-lg shadow-indigo-600/20">Digital ID</button>
          <button className="px-4 py-2 text-slate-400 text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-slate-800 transition-all">Support</button>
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
          {/* Upcoming Exams Timeline */}
          <div className="bg-slate-900 border border-slate-800 rounded-[2.5rem] p-8 shadow-2xl relative overflow-hidden">
             <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none">
                <Clock size={160} />
             </div>
             <h3 className="text-xl font-black text-white tracking-tighter mb-6 flex items-center">
                <Calendar className="mr-3 text-indigo-500" size={20} />
                Upcoming Academic Assessments
             </h3>
             <div className="space-y-4">
                {[
                  { title: 'Advanced Calculus', type: 'Final Exam', date: 'April 12, 09:00 AM', status: 'Priority' },
                  { title: 'Organic Chemistry', type: 'Laboratory Audit', date: 'April 15, 02:00 PM', status: 'Standard' },
                  { title: 'English Literature', type: 'Term Paper Due', date: 'April 18, 11:59 PM', status: 'Warning' },
                ].map((exam, i) => (
                  <div key={i} className="flex items-center justify-between p-4 bg-slate-950/50 border border-slate-800 rounded-2xl group hover:border-indigo-500/30 transition-all">
                    <div className="flex items-center space-x-4">
                      <div className={`w-1.5 h-1.5 rounded-full ${exam.status === 'Priority' ? 'bg-indigo-500 animate-pulse' : 'bg-slate-700'}`} />
                      <div>
                        <p className="text-white font-bold text-sm tracking-tight">{exam.title}</p>
                        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{exam.type}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-black text-indigo-400 uppercase tracking-widest">{exam.date}</p>
                    </div>
                  </div>
                ))}
             </div>
          </div>
        </div>

        <div className="space-y-8">
          {/* Announcements Hub */}
          <div className="bg-indigo-600 rounded-[2.5rem] p-8 shadow-2xl shadow-indigo-600/20 text-white relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-6 opacity-20 group-hover:scale-110 transition-transform">
               <Bell size={80} />
            </div>
            <h3 className="text-xl font-black tracking-tighter mb-6">Security Bulletin</h3>
            <div className="space-y-6">
               <div className="pb-6 border-b border-indigo-400/30">
                  <p className="text-xs font-black uppercase tracking-widest mb-2 opacity-70">Mar 12, 2024</p>
                  <p className="font-bold text-sm leading-relaxed">Campus WiFi upgrade scheduled for Block-B nodes at 23:00.</p>
               </div>
               <div>
                  <p className="text-xs font-black uppercase tracking-widest mb-2 opacity-70">Mar 10, 2024</p>
                  <p className="font-bold text-sm leading-relaxed">Spring-Fest 2024 audition signups are now live in the Activity Hub.</p>
               </div>
            </div>
            <button className="w-full mt-8 py-3 bg-white text-indigo-600 text-[10px] font-black uppercase tracking-widest rounded-xl shadow-xl">Audit Full Feed</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
