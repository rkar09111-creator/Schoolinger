import React, { useState } from 'react';
import { useManagementStore } from '../services/managementStore';
import ModuleShell from '../components/ModuleShell';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Megaphone, Send, ShieldCheck } from 'lucide-react';

const CommunicationHub = () => {
  const { announcements, postAnnouncement } = useManagementStore();
  const [showForm, setShowForm] = useState(false);
  const [newMsg, setNewMsg] = useState({ title: '', content: '', priority: 'Normal' });

  const handleSubmit = (e) => {
    e.preventDefault();
    postAnnouncement(newMsg);
    setShowForm(false);
    setNewMsg({ title: '', content: '', priority: 'Normal' });
  };

  return (
    <div className="relative">
      <ModuleShell 
        title="Institutional Communication Hub"
        description="Broadcast mission-critical notices and manage institutional protocol alerts."
        stats={[
          { label: 'Total Broadcasts', value: announcements.length, change: '+1', trend: 'up' },
          { label: 'Priority Alerts', value: announcements.filter(a => a.priority === 'High').length, change: 'Stable', trend: 'up' },
          { label: 'Transmission Status', value: 'Live', change: '100%', trend: 'up' },
          { label: 'Network Integrity', value: 'Optimal', change: 'Active', trend: 'up' },
        ]}
        tableHeaders={['ID', 'Transmission Title', 'Priority', 'Status', 'Date']}
        tableData={announcements.map(a => ({
           id: a.id,
           title: a.title,
           priority: a.priority,
           status: 'Delivered',
           date: a.date
        }))}
      />

      <button 
        onClick={() => setShowForm(true)}
        className="fixed bottom-8 right-8 w-14 h-14 bg-rose-600 rounded-full flex items-center justify-center text-white shadow-2xl hover:scale-110 active:scale-95 transition-all z-50 group"
      >
        <Megaphone size={24} />
      </button>

      <AnimatePresence>
        {showForm && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowForm(false)} className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-[60]" />
            <motion.div initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} className="fixed right-0 top-0 h-full w-full max-w-md bg-slate-900 border-l border-slate-800 z-[70] shadow-2xl p-8">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="text-xl font-bold text-white">Broadcast Announcement</h2>
                  <p className="text-slate-500 text-xs mt-1">Multi-channel transmission protocol</p>
                </div>
                <button onClick={() => setShowForm(false)} className="p-2 hover:bg-slate-800 rounded-lg text-slate-400"><X size={20} /></button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Notice Headline</label>
                  <input required value={newMsg.title} onChange={(e) => setNewMsg({...newMsg, title: e.target.value})} placeholder="e.g. Critical Server Maintenance" className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-white focus:ring-1 ring-indigo-500 outline-none" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Priority Matrix</label>
                  <select value={newMsg.priority} onChange={(e) => setNewMsg({...newMsg, priority: e.target.value})} className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-white">
                    <option value="Normal">Routine Broadcast</option>
                    <option value="High">Urgent Protocol</option>
                    <option value="Critical">Immediate Action Required</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Protocol Intelligence</label>
                  <textarea required value={newMsg.content} onChange={(e) => setNewMsg({...newMsg, content: e.target.value})} placeholder="Describe the announcement details..." className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-white h-32 resize-none focus:ring-1 ring-indigo-500 outline-none" />
                </div>

                <div className="pt-8">
                  <button type="submit" className="w-full bg-rose-600 hover:bg-rose-500 text-white font-bold py-4 rounded-xl shadow-lg shadow-rose-600/20 transition-all flex items-center justify-center">
                    <Send size={18} className="mr-2" />
                    Authorize Transmission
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

export default CommunicationHub;
