import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useManagementStore } from '../services/managementStore';
import { 
  History, Search, Shield, 
  ExternalLink, Download, Clock,
  Eye, FileText, AlertTriangle
} from 'lucide-react';

const SystemAudit = () => {
  const { saasEvents } = useManagementStore();
  const [filter, setFilter] = useState('');

  const filteredEvents = saasEvents.filter(e => 
    e.target.toLowerCase().includes(filter.toLowerCase()) ||
    e.type.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-white tracking-tighter italic">Forensic Audit Ledger<span className="text-indigo-500">.</span></h1>
          <p className="text-slate-500 text-sm font-bold uppercase tracking-widest mt-1">Ecosystem-wide Multi-tenant Event Log</p>
        </div>
        <div className="flex items-center space-x-3 bg-slate-900 border border-slate-800 p-2 rounded-2xl shadow-inner">
           <button className="px-5 py-2.5 bg-indigo-600 text-white text-[10px] font-black uppercase tracking-widest rounded-xl shadow-lg shadow-indigo-600/20">Sync Logs</button>
           <button className="px-5 py-2.5 border border-slate-800 text-slate-400 text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-slate-800 transition-all flex items-center">
              <Download size={14} className="mr-2" /> Export CSV
           </button>
        </div>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-[2.5rem] overflow-hidden shadow-3xl">
        <div className="p-8 border-b border-slate-800 bg-slate-900/50 backdrop-blur-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="relative group max-w-md w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600 group-focus-within:text-indigo-500 transition-colors" size={18} />
            <input 
              type="text" 
              placeholder="Search by Institution, Actor, or Protocol..." 
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-2xl py-4 pl-12 pr-6 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all font-bold"
            />
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center text-xs font-black text-slate-500 uppercase tracking-widest px-4 py-2 bg-slate-950 rounded-xl border border-slate-800">
              <Shield size={14} className="mr-2 text-indigo-500" /> AES-256 Protected
            </div>
            <div className="flex items-center text-xs font-black text-slate-500 uppercase tracking-widest px-4 py-2 bg-slate-950 rounded-xl border border-slate-800">
               <Clock size={14} className="mr-2 text-amber-500" /> Retention: 365 Days
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-950 text-[10px] font-black text-slate-500 uppercase tracking-widest">
                <th className="px-8 py-5">Event Identifier</th>
                <th className="px-8 py-5">Protocol type</th>
                <th className="px-8 py-5">Target Node</th>
                <th className="px-8 py-5">Actor / Origin</th>
                <th className="px-8 py-5">Timestamp</th>
                <th className="px-8 py-5">Control</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {filteredEvents.map((event, idx) => (
                <motion.tr 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  key={event.id} 
                  className="hover:bg-slate-800/30 transition-colors group"
                >
                  <td className="px-8 py-6">
                    <div className="flex items-center space-x-3">
                       <div className="w-8 h-8 rounded-lg bg-slate-950 flex items-center justify-center text-slate-600 font-black text-[10px] border border-slate-800">
                        {event.id.charAt(0)}
                       </div>
                       <span className="text-white font-bold text-sm">#{event.id}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${
                      event.type === 'Security' ? 'bg-rose-500/10 border-rose-500/20 text-rose-500' :
                      event.type === 'Onboarding' ? 'bg-indigo-500/10 border-indigo-500/20 text-indigo-500' :
                      'bg-emerald-500/10 border-emerald-500/20 text-emerald-500'
                    }`}>
                      {event.type}
                    </span>
                  </td>
                  <td className="px-8 py-6">
                    <p className="text-white font-bold text-sm tracking-tight">{event.target}</p>
                    <p className="text-[10px] text-slate-600 font-black uppercase tracking-widest mt-0.5">{event.content || 'System Protocol'}</p>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center">
                       <div className="w-6 h-6 rounded-md bg-indigo-600/20 text-indigo-400 flex items-center justify-center mr-2 border border-indigo-500/20">
                          <Eye size={12} />
                       </div>
                       <span className="text-slate-400 font-bold text-xs">{event.actor}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <span className="text-slate-500 text-xs font-black italic">{event.timestamp}</span>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-2 bg-slate-900 border border-slate-800 text-slate-400 rounded-lg hover:text-white transition-all">
                        <FileText size={16} />
                      </button>
                      <button className="p-2 bg-slate-900 border border-slate-800 text-slate-400 rounded-lg hover:text-white transition-all">
                        <ExternalLink size={16} />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {filteredEvents.length === 0 && (
          <div className="p-20 text-center">
             <AlertTriangle className="mx-auto text-slate-800 mb-4" size={48} />
             <p className="text-slate-500 font-bold uppercase tracking-widest text-sm">No Audit Data Found for Current Schema</p>
          </div>
        )}

        <div className="p-8 bg-slate-950/50 border-t border-slate-800 text-center">
           <p className="text-[10px] text-slate-600 font-black uppercase tracking-[0.4em]">Audit Node synchronized with Root DB // v2.5.0</p>
        </div>
      </div>
    </div>
  );
};

export default SystemAudit;
