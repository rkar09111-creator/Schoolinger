import React, { useState } from 'react';
import { useManagementStore } from '../services/managementStore';
import ModuleShell from '../components/ModuleShell';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Bus, Package, Settings2 } from 'lucide-react';

const LogisticsManagement = () => {
  const { logistics, updateFleetStatus, addInventoryItem } = useManagementStore();
  const [activeTab, setActiveTab] = useState('Fleet');
  const [showForm, setShowForm] = useState(false);
  const [newItem, setNewItem] = useState({ item: '', quantity: '', category: '', reorder: 'No' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (activeTab === 'Inventory') {
      addInventoryItem(newItem);
    }
    setShowForm(false);
    setNewItem({ item: '', quantity: '', category: '', reorder: 'No' });
  };

  return (
    <div className="relative">
      <div className="flex space-x-4 mb-8">
        <button onClick={() => setActiveTab('Fleet')} className={`px-6 py-2 rounded-xl text-sm font-bold transition-all flex items-center ${activeTab === 'Fleet' ? 'bg-indigo-600 text-white' : 'bg-slate-900 text-slate-500 border border-slate-800'}`}>
          <Bus size={18} className="mr-2" /> Transport Fleet
        </button>
        <button onClick={() => setActiveTab('Inventory')} className={`px-6 py-2 rounded-xl text-sm font-bold transition-all flex items-center ${activeTab === 'Inventory' ? 'bg-indigo-600 text-white' : 'bg-slate-900 text-slate-500 border border-slate-800'}`}>
          <Package size={18} className="mr-2" /> Resource Inventory
        </button>
      </div>

      <ModuleShell 
        title={activeTab === 'Fleet' ? 'Fleet Protocols' : 'Resource Inventory'}
        description={`Command center for institutional ${activeTab.toLowerCase()} assets.`}
        stats={[
          { label: activeTab === 'Fleet' ? 'Active Vehicles' : 'Critical Items', value: activeTab === 'Fleet' ? logistics.fleet.length : '12', change: '0', trend: 'up' },
          { label: 'Operational Status', value: 'Nominal', change: 'Stable', trend: 'up' },
          { label: 'Asset Health', value: '94%', change: '+0.5%', trend: 'up' },
          { label: 'Supply Index', value: 'Optimal', change: 'Verified', trend: 'up' },
        ]}
        tableHeaders={activeTab === 'Fleet' ? ['ID', 'Route', 'Driver', 'Status', 'Capacity'] : ['Item', 'Quantity', 'Category', 'Reorder Alert']}
        tableData={activeTab === 'Fleet' ? logistics.fleet : logistics.inventory}
      />

      {activeTab === 'Inventory' && (
        <button onClick={() => setShowForm(true)} className="fixed bottom-8 right-8 w-14 h-14 bg-indigo-600 rounded-full flex items-center justify-center text-white shadow-2xl hover:scale-110 active:scale-95 transition-all z-50">
          <Package size={24} />
        </button>
      )}

      <AnimatePresence>
        {showForm && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowForm(false)} className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-[60]" />
            <motion.div initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} className="fixed right-0 top-0 h-full w-full max-w-md bg-slate-900 border-l border-slate-800 z-[70] shadow-2xl p-8">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="text-xl font-bold text-white">Log Asset</h2>
                  <p className="text-slate-500 text-xs mt-1">Register institutional resource</p>
                </div>
                <button onClick={() => setShowForm(false)} className="p-2 hover:bg-slate-800 rounded-lg text-slate-400">
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Item Name</label>
                  <input required type="text" value={newItem.item} onChange={(e) => setNewItem({...newItem, item: e.target.value})} placeholder="e.g. Projector Lamps" className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-white focus:ring-1 focus:ring-indigo-500 outline-none" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Quantity</label>
                  <input required type="text" value={newItem.quantity} onChange={(e) => setNewItem({...newItem, quantity: e.target.value})} placeholder="e.g. 100 units" className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-white focus:ring-1 focus:ring-indigo-500 outline-none" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Category</label>
                  <select value={newItem.category} onChange={(e) => setNewItem({...newItem, category: e.target.value})} className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-white outline-none">
                    <option value="Admin">Administration</option>
                    <option value="Academic">Academic Supplies</option>
                    <option value="Maintenance">Maintenance</option>
                  </select>
                </div>
                <div className="pt-8">
                  <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 rounded-xl shadow-lg transition-all">
                    Finalize Entry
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

export default LogisticsManagement;
