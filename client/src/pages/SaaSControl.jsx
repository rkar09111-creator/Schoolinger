import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useManagementStore } from '../services/managementStore';
import ModuleShell from '../components/ModuleShell';
import { 
  Plus, Search, Globe, Shield, 
  CreditCard, ExternalLink, Power,
  Settings, MoreVertical, LayoutGrid,
  TrendingUp, Users, Building
} from 'lucide-react';

const SaaSControl = () => {
  const { onboardedSchools, updateSchoolStatus, updateSchoolPayment, addSchool } = useManagementStore();
  const [showAddModal, setShowAddModal] = useState(false);
  const [newSchool, setNewSchool] = useState({ name: '', domain: '', plan: 'Standard' });

  const handleOnboard = (e) => {
    e.preventDefault();
    addSchool({ 
      ...newSchool, 
      students: 0, 
      status: 'Active', 
      payment: 'Paid', 
      mrr: newSchool.plan === 'Enterprise' ? 450 : newSchool.plan === 'Pro' ? 250 : 150 
    });
    setShowAddModal(false);
  };

  const stats = [
    { label: 'Ecosystem Nodes', value: onboardedSchools.length, icon: Building, color: 'text-indigo-400' },
    { label: 'Platform Students', value: onboardedSchools.reduce((acc, s) => acc + s.students, 0), icon: Users, color: 'text-emerald-400' },
    { label: 'Active MRR', value: `$${onboardedSchools.reduce((acc, s) => acc + s.mrr, 0)}`, icon: CreditCard, color: 'text-amber-400' },
    { label: 'Global Health', value: '99.99%', icon: Shield, color: 'text-rose-400' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-white tracking-tighter italic">SaaS Master Registry<span className="text-indigo-500">.</span></h1>
          <p className="text-slate-500 text-sm font-bold uppercase tracking-widest mt-1">Ecosystem Multi-Tenant Control Hub</p>
        </div>
        <button 
          onClick={() => setShowAddModal(true)}
          className="flex items-center space-x-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-black uppercase tracking-widest rounded-2xl shadow-xl shadow-indigo-600/20 transition-all"
        >
          <Plus size={18} />
          <span>Onboard New Institution</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            key={i} 
            className="bg-slate-900 border border-slate-800 p-6 rounded-[2rem] shadow-2xl relative overflow-hidden group"
          >
            <div className={`p-3 bg-slate-950 rounded-xl w-fit mb-4 ${stat.color} border border-slate-800 shadow-inner`}>
              <stat.icon size={22} />
            </div>
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">{stat.label}</p>
            <h3 className="text-2xl font-black text-white tracking-tighter">{stat.value}</h3>
          </motion.div>
        ))}
      </div>

      <ModuleShell 
        title="Institutional Node Map"
        description="Global management of registered school instances and their commercial status."
        tableHeaders={['Institution', 'Node Performance', 'Commercial Status', 'Control Panel']}
        tableData={onboardedSchools.map(school => ({
          name: (
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-center text-indigo-500 font-black">
                {school.name.charAt(0)}
              </div>
              <div>
                <p className="text-white font-bold text-sm tracking-tight">{school.name}</p>
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest flex items-center">
                  <Globe size={10} className="mr-1" /> {school.domain}
                </p>
              </div>
            </div>
          ),
          performance: (
            <div>
              <p className="text-white font-bold text-xs">{school.students.toLocaleString()} Students</p>
              <div className="w-full h-1 bg-slate-800 rounded-full mt-2 overflow-hidden">
                <div className="h-full bg-indigo-500" style={{ width: `${(school.students/1500)*100}%` }} />
              </div>
              <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest mt-1">{school.plan} Implementation</p>
            </div>
          ),
          status: (
            <div className="flex flex-col space-y-2">
              <span className={`px-2 py-1 rounded-lg text-[10px] font-black uppercase inline-block border w-fit ${
                school.status === 'Active' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-500' : 'bg-rose-500/10 border-rose-500/20 text-rose-500'
              }`}>
                {school.status}
              </span>
              <span className={`px-2 py-1 rounded-lg text-[10px] font-black uppercase inline-block border w-fit ${
                school.payment === 'Paid' ? 'bg-indigo-500/10 border-indigo-500/20 text-indigo-500' : 'bg-amber-500/10 border-amber-500/20 text-amber-500'
              }`}>
                {school.payment}
              </span>
            </div>
          ),
          controls: (
            <div className="flex items-center space-x-2">
              <button 
                onClick={() => updateSchoolStatus(school.id, school.status === 'Active' ? 'Suspended' : 'Active')}
                className={`p-2 rounded-xl border transition-all ${
                  school.status === 'Active' ? 'bg-rose-500/10 border-rose-500/20 text-rose-500 hover:bg-rose-600 hover:text-white' : 'bg-emerald-500/10 border-emerald-500/20 text-emerald-500 hover:bg-emerald-600 hover:text-white'
                }`}
                title="Toggle System Access"
              >
                <Power size={16} />
              </button>
              <button className="p-2 bg-slate-900 border border-slate-800 text-slate-400 rounded-xl hover:text-white transition-all">
                <Settings size={16} />
              </button>
              <button className="p-2 bg-slate-900 border border-slate-800 text-slate-400 rounded-xl hover:text-white transition-all">
                <ExternalLink size={16} />
              </button>
            </div>
          )
        }))}
      />

      {/* Onboarding Modal Placeholder */}
      <AnimatePresence>
        {showAddModal && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowAddModal(false)}
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
            />
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative bg-slate-900 border border-slate-800 w-full max-w-md rounded-[2.5rem] p-10 shadow-3xl"
            >
              <h3 className="text-2xl font-black text-white tracking-tighter mb-2 italic">Onboard Node.</h3>
              <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-8">Deploying new institutional instance</p>
              
              <form onSubmit={handleOnboard} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Institutional Name</label>
                  <input 
                    required
                    value={newSchool.name}
                    onChange={(e) => setNewSchool({ ...newSchool, name: e.target.value })}
                    type="text" 
                    placeholder="e.g. Royal Academy"
                    className="w-full bg-slate-950 border border-slate-800 text-white px-5 py-4 rounded-2xl focus:outline-none focus:border-indigo-500 transition-all font-bold" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Domain Logic</label>
                  <input 
                    required
                    value={newSchool.domain}
                    onChange={(e) => setNewSchool({ ...newSchool, domain: e.target.value })}
                    type="text" 
                    placeholder="e.g. royal.edu"
                    className="w-full bg-slate-950 border border-slate-800 text-white px-5 py-4 rounded-2xl focus:outline-none focus:border-indigo-500 transition-all font-bold" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Service Tier</label>
                  <select 
                    value={newSchool.plan}
                    onChange={(e) => setNewSchool({ ...newSchool, plan: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 text-white px-5 py-4 rounded-2xl focus:outline-none focus:border-indigo-500 transition-all font-black appearance-none"
                  >
                    <option value="Standard">Standard Node (Low Load)</option>
                    <option value="Pro">Pro Interface (Scale Ready)</option>
                    <option value="Enterprise">Enterprise Logic (Dedicated Hub)</option>
                  </select>
                </div>
                <button type="submit" className="w-full py-4 bg-indigo-600 text-white text-xs font-black uppercase tracking-widest rounded-2xl shadow-xl shadow-indigo-600/20 active:scale-95 transition-all">
                  Initialize Node Deployment
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SaaSControl;
