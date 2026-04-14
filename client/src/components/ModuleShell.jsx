import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MoreVertical, Trash2, Edit, FileDown, UploadCloud } from 'lucide-react';

const ModuleShell = ({ title, description, stats = [], tableHeaders = [], tableData = [], children, onRemove, onBulkUpload }) => {
  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* Dynamic Header Protocol */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-white tracking-tighter">{title}<span className="text-indigo-500">.</span></h1>
          <p className="text-slate-500 text-sm mt-1 uppercase tracking-widest font-bold">{description}</p>
        </div>
        
        <div className="flex items-center space-x-3">
          {onBulkUpload && (
            <button 
              onClick={onBulkUpload}
              className="flex items-center px-4 py-2 bg-slate-900 border border-slate-800 text-slate-400 hover:text-white rounded-xl text-xs font-bold transition-all group"
            >
              <UploadCloud size={16} className="mr-2 group-hover:scale-110 transition-transform" />
              Bulk Import
            </button>
          )}
          <button className="flex items-center px-4 py-2 bg-slate-900 border border-slate-800 text-slate-400 hover:text-white rounded-xl text-xs font-bold transition-all group">
            <FileDown size={16} className="mr-2" />
            Export Matrix
          </button>
        </div>
      </div>

      {/* KPI Intelligence Matrix */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            key={stat.label} 
            className="bg-slate-900 border border-slate-800 p-6 rounded-3xl relative overflow-hidden group hover:border-indigo-500/30 transition-all"
          >
            <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest mb-1">{stat.label}</p>
            <h3 className="text-2xl font-black text-white tracking-tighter">{stat.value}</h3>
            <div className={`mt-2 flex items-center text-[10px] font-bold ${stat.trend === 'up' ? 'text-emerald-500' : 'text-rose-500'}`}>
              <span className="mr-1">{stat.change}</span>
              <span className="opacity-40">vs prev protocol</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Management Grid / Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-[2.5rem] shadow-2xl overflow-hidden overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-800 bg-slate-950/50">
              {tableHeaders.map(header => (
                <th key={header} className="px-6 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest border-r border-slate-800/50 last:border-0">{header}</th>
              ))}
              <th className="px-6 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest text-center">Protocol Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/50">
            {tableData.map((row, idx) => (
              <tr key={idx} className="hover:bg-indigo-600/[0.02] transition-colors group">
                {Object.values(row).map((val, i) => (
                  <td key={i} className="px-6 py-5 text-sm text-slate-300 font-medium whitespace-nowrap border-r border-slate-800/50 last:border-0">{val}</td>
                ))}
                <td className="px-6 py-5">
                  <div className="flex items-center justify-center space-x-2">
                    <button className="p-2 text-slate-500 hover:text-white hover:bg-slate-800 rounded-lg transition-all"><Edit size={14} /></button>
                    <button 
                      onClick={() => onRemove && onRemove(row.id || row.ID)}
                      className="p-2 text-slate-500 hover:text-rose-500 hover:bg-rose-500/10 rounded-lg transition-all"
                    ><Trash2 size={14} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {tableData.length === 0 && (
          <div className="py-20 flex flex-col items-center justify-center opacity-40">
            <MoreVertical size={48} className="mb-4 text-slate-700" />
            <p className="text-sm font-bold text-slate-500">Operational Data Matrix Empty</p>
            <p className="text-[10px] uppercase font-black tracking-widest">Protocol Sync Required</p>
          </div>
        )}
      </div>

      {children}
    </div>
  );
};

export default ModuleShell;
