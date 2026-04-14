import React, { useState } from 'react';
import { useManagementStore } from '../services/managementStore';
import ModuleShell from '../components/ModuleShell';
import { motion } from 'framer-motion';
import { Check, X as XIcon, Clock, Calendar, Search, Users } from 'lucide-react';

const AttendanceDaily = () => {
  const { students, attendanceRecords, markAttendance } = useManagementStore();
  const [selectedDate, setSelectedDate] = useState('2024-03-12');
  const [activeGrade, setActiveGrade] = useState('10-A');

  const filteredStudents = students.filter(s => s.grade === activeGrade);
  const currentRecords = attendanceRecords[selectedDate] || {};

  const stats = [
    { label: 'Present Today', value: Object.values(currentRecords).filter(v => v === 'Present').length, change: '+2', trend: 'up' },
    { label: 'Absent Personnel', value: Object.values(currentRecords).filter(v => v === 'Absent').length, change: '-1', trend: 'down' },
    { label: 'Presence Mean', value: students.length > 0 ? `${Math.round((Object.values(currentRecords).filter(v => v === 'Present').length / students.length) * 100)}%` : '0%', change: 'Stable', trend: 'up' },
    { label: 'Cloud Sync', value: 'Verified', change: 'Live', trend: 'up' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex space-x-4">
           {['10-A', '09-B', '11-C'].map(grade => (
             <button 
              key={grade}
              onClick={() => setActiveGrade(grade)}
              className={`px-6 py-2 rounded-xl text-xs font-bold transition-all ${activeGrade === grade ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' : 'bg-slate-900 text-slate-500 border border-slate-800'}`}
             >
               Node Cluster {grade}
             </button>
           ))}
        </div>
        <div className="flex items-center space-x-3 bg-slate-900/50 p-2 rounded-2xl border border-slate-800">
          <Calendar size={16} className="text-slate-500 ml-2" />
          <input 
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="bg-transparent text-sm font-bold text-white focus:outline-none pr-4"
          />
        </div>
      </div>

      <ModuleShell 
        title="Institutional Presence Matrix"
        description="Daily student attendance logging and real-time synchronization with academic analytics."
        stats={stats}
        tableHeaders={['Full Identity', 'Grade Node', 'Attendance Status', 'Protocol Action']}
        tableData={filteredStudents.map(s => ({
          name: s.name,
          grade: s.grade,
          status: (
            <div className={`px-2 py-1 rounded-lg border text-[10px] font-black inline-flex items-center ${
              currentRecords[s.id] === 'Present' ? 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20' : 
              currentRecords[s.id] === 'Absent' ? 'text-rose-500 bg-rose-500/10 border-rose-500/20' : 
              'text-slate-500 bg-slate-900 border-slate-800'
            }`}>
              {currentRecords[s.id] ? currentRecords[s.id].toUpperCase() : 'NOT MARKED'}
            </div>
          ),
          action: (
             <div className="flex items-center space-x-2">
                <button 
                  onClick={() => markAttendance(selectedDate, s.id, 'Present')}
                  className={`p-2 rounded-lg transition-all ${currentRecords[s.id] === 'Present' ? 'bg-emerald-600 text-white shadow-lg' : 'bg-slate-950 text-slate-500 hover:bg-slate-800'}`}
                >
                  <Check size={14} />
                </button>
                <button 
                  onClick={() => markAttendance(selectedDate, s.id, 'Absent')}
                  className={`p-2 rounded-lg transition-all ${currentRecords[s.id] === 'Absent' ? 'bg-rose-600 text-white shadow-lg' : 'bg-slate-950 text-slate-500 hover:bg-slate-800'}`}
                >
                  <XIcon size={14} />
                </button>
             </div>
          )
        }))}
      />
    </div>
  );
};

export default AttendanceDaily;
