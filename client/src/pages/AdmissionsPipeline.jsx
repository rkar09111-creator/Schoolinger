import React from 'react';
import { useManagementStore } from '../services/managementStore';
import ModuleShell from '../components/ModuleShell';
import { motion } from 'framer-motion';
import { UserPlus, ArrowRight, UserCheck, Search, Clock, ShieldAlert, X } from 'lucide-react';

const AdmissionsPipeline = () => {
  const { admissions, updateAdmissionStatus, approveAdmission } = useManagementStore();

  const getStatusColor = (status) => {
    switch(status) {
      case 'Enquiry': return 'text-slate-400 bg-slate-900 border-slate-800';
      case 'Interview': return 'text-amber-500 bg-amber-500/10 border-amber-500/20';
      case 'Entrance Exam': return 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20';
      case 'Approved': return 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20';
      default: return 'text-slate-400 bg-slate-900 border-slate-800';
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <ModuleShell 
        title="Institutional Admission Pipeline"
        description="Lifecycle tracking for candidate onboarding from Enquiry to Student Conversion."
        stats={[
          { label: 'Total Enquiries', value: admissions.length, change: '+5%', trend: 'up' },
          { label: 'Conversion Yield', value: '18%', change: '+2%', trend: 'up' },
          { label: 'Active Interviews', value: admissions.filter(a => a.status === 'Interview').length, change: 'Stable', trend: 'up' },
          { label: 'Pipeline Velocity', value: '4.2d', change: '-1.1d', trend: 'up' },
        ]}
        tableHeaders={['Protocol ID', 'Candidate Identity', 'Target Grade', 'Application Date', 'Intelligence Status', 'Action Protocol']}
        tableData={admissions.map(a => ({
          id: a.id,
          name: a.name,
          grade: a.grade,
          date: a.date,
          status: (
            <div className={`px-2 py-1 rounded-lg border text-[10px] font-black inline-flex items-center ${getStatusColor(a.status)}`}>
              {a.status.toUpperCase()}
            </div>
          ),
          action: (
            <div className="flex items-center space-x-2">
               <select 
                onChange={(e) => updateAdmissionStatus(a.id, e.target.value)}
                className="bg-slate-950 border border-slate-800 text-[10px] font-bold py-1 px-2 rounded-lg text-slate-400 focus:outline-none"
               >
                 <option value="">Move Proto...</option>
                 <option value="Interview">To Interview</option>
                 <option value="Entrance Exam">To Entrance Exam</option>
               </select>
               <button 
                onClick={() => approveAdmission(a.id)}
                className="p-1.5 bg-emerald-600/10 text-emerald-500 hover:bg-emerald-600 hover:text-white rounded-lg transition-all"
                title="Convert to Student"
               >
                 <UserCheck size={14} />
               </button>
            </div>
          )
        }))}
      />

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {['Enquiry', 'Interview', 'Entrance Exam', 'Approved'].map((stage, idx) => (
           <div key={stage} className="bg-slate-900/50 border border-slate-800/50 p-6 rounded-3xl relative overflow-hidden group">
              <div className="flex items-center justify-between mb-4">
                 <h3 className="text-sm font-bold text-white">{stage}</h3>
                 <span className="text-[10px] font-black text-indigo-500 bg-indigo-500/10 px-2 py-0.5 rounded-full">
                    {admissions.filter(a => a.status?.trim() === stage).length} Nodes
                 </span>
              </div>
              <div className="space-y-3">
                 {admissions.filter(a => a.status?.trim() === stage).map(a => (
                    <div key={a.id} className="p-3 bg-slate-950 border border-slate-800 rounded-xl text-[10px] text-slate-400 font-bold group-hover:border-indigo-500/30 transition-all flex justify-between items-center">
                       {a.name}
                       <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                 ))}
                 {admissions.filter(a => a.status?.trim() === stage).length === 0 && (
                   <div className="py-8 border-2 border-dashed border-slate-800/50 rounded-xl flex items-center justify-center text-[10px] text-slate-600 uppercase font-bold">
                      Protocol Empty
                   </div>
                 )}
              </div>
           </div>
        ))}
      </div>
    </div>
  );
};

export default AdmissionsPipeline;
