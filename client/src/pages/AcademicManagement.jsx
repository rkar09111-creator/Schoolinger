import React, { useState } from 'react';
import { useManagementStore } from '../services/managementStore';
import ModuleShell from '../components/ModuleShell';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Award, Medal, BookOpen } from 'lucide-react';

const AcademicManagement = () => {
  const { academicResults, students, submitMarks } = useManagementStore();
  const [showGradeForm, setShowGradeForm] = useState(false);
  const [gradeData, setGradeData] = useState({ studentId: '', subject: 'Science', marks: 0, max: 100 });

  const handleGradeSubmit = (e) => {
    e.preventDefault();
    submitMarks({ ...gradeData, marks: parseFloat(gradeData.marks) });
    setShowGradeForm(false);
    setGradeData({ studentId: '', subject: 'Science', marks: 0, max: 100 });
  };

  const tableData = academicResults.map(r => ({
    ...r,
    studentName: students.find(s => s.id === r.studentId)?.name || 'Unknown',
    grade: r.marks >= 80 ? 'A+' : r.marks >= 60 ? 'B' : 'C'
  }));

  return (
    <div className="relative">
      <ModuleShell 
        title="Grading & Ranking Engine"
        description="Process dynamic assessment results and institutional academic standings."
        stats={[
          { label: 'Ranked Students', value: academicResults.length, change: '+1', trend: 'up' },
          { label: 'Average Score', value: '74.2%', change: '+2.1%', trend: 'up' },
          { label: 'Pass Ratio', value: '98%', change: 'Stable', trend: 'up' },
          { label: 'Top Scorer', value: tableData.find(r => r.rank === 1)?.studentName || 'N/A', change: 'Elite', trend: 'up' },
        ]}
        tableHeaders={['Rank', 'Student', 'Subject', 'Marks', 'Max', 'Grade']}
        tableData={tableData.map(r => ({
           id: r.rank,
           name: r.studentName,
           subject: r.subject,
           marks: r.marks,
           max: r.max,
           status: r.grade
        })).sort((a, b) => a.id - b.id)}
      />

      <button 
        onClick={() => setShowGradeForm(true)}
        className="fixed bottom-8 right-8 w-14 h-14 bg-indigo-600 rounded-full flex items-center justify-center text-white shadow-2xl hover:scale-110 active:scale-95 transition-all z-50 group"
      >
        <Medal size={24} />
      </button>

      <AnimatePresence>
        {showGradeForm && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowGradeForm(false)} className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-[60]" />
            <motion.div initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} className="fixed right-0 top-0 h-full w-full max-w-md bg-slate-900 border-l border-slate-800 z-[70] shadow-2xl p-8">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="text-xl font-bold text-white">Submit Academic Grade</h2>
                  <p className="text-slate-500 text-xs mt-1">Institutional ranking update protocol</p>
                </div>
                <button onClick={() => setShowGradeForm(false)} className="p-2 hover:bg-slate-800 rounded-lg text-slate-400"><X size={20} /></button>
              </div>

              <form onSubmit={handleGradeSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Target Student</label>
                  <select 
                    required 
                    value={gradeData.studentId} 
                    onChange={(e) => setGradeData({...gradeData, studentId: e.target.value})}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-white"
                  >
                    <option value="">Select Candidate</option>
                    {students.map(s => (
                      <option key={s.id} value={s.id}>{s.name} ({s.grade})</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Subject Matrix</label>
                  <select value={gradeData.subject} onChange={(e) => setGradeData({...gradeData, subject: e.target.value})} className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-white">
                    <option value="Science">Global Science</option>
                    <option value="Mathematics">Advanced Mathematics</option>
                    <option value="Literature">Linguistic Studies</option>
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Marks Obtained</label>
                    <input required type="number" value={gradeData.marks} onChange={(e) => setGradeData({...gradeData, marks: e.target.value})} className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-white" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Max Threshold</label>
                    <input required type="number" value={gradeData.max} onChange={(e) => setGradeData({...gradeData, max: e.target.value})} className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-white focus:ring-1 ring-indigo-500 outline-none" />
                  </div>
                </div>

                <div className="pt-8">
                  <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-4 rounded-xl shadow-lg shadow-indigo-600/20 transition-all flex items-center justify-center">
                    <Award size={18} className="mr-2" />
                    Publish to Rank Engine
                  </button>
                </div>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AcademicManagement;
