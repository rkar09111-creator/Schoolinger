import React, { useEffect } from 'react';
import { useIntelligenceStore } from '../services/intelligenceStore';
import ModuleShell from '../components/ModuleShell';
import { motion, AnimatePresence } from 'framer-motion';
import { Map, Navigation, Activity, Radio, ShieldCheck, Compass, MapPin } from 'lucide-react';

const LiveTracking = () => {
  const { busRoutes, tickGPS } = useIntelligenceStore();

  useEffect(() => {
    const interval = setInterval(() => {
      tickGPS();
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <ModuleShell 
        title="Real-time Logistics Tracking (NBS-4)"
        description="Autonomous GPS telemetry and fleet intelligence monitoring. Synchronized via Layer 4 Socket protocol."
        stats={[
          { label: 'Active Fleet', value: busRoutes.length, change: 'Live', trend: 'up' },
          { label: 'Signal Strength', value: 'Optimal', change: '98%', trend: 'up' },
          { label: 'Avg Speed', value: '42 km/h', change: '+5%', trend: 'up' },
          { label: 'Protocol Sink', value: 'Socket.io v4', change: 'Active', trend: 'up' },
        ]}
        tableHeaders={['Fleet ID', 'Route Corridor', 'Telemetry (Lat/Lng)', 'Velocity', 'Status']}
        tableData={busRoutes.map(b => ({
          id: b.id,
          route: b.route,
          geo: (
             <div className="font-mono text-[10px] text-indigo-400">
                {b.lat.toFixed(4)}N / {b.lng.toFixed(4)}E
             </div>
          ),
          velocity: b.speed,
          status: (
            <div className={`px-2 py-1 rounded-lg border text-[10px] font-black inline-flex items-center ${
              b.status === 'Live' ? 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20' : 'text-slate-500 bg-slate-500/10 border-slate-500/20'
            }`}>
              <Radio size={10} className={`mr-1 ${b.status === 'Live' ? 'animate-pulse' : ''}`} />
              {b.status === 'Live' ? 'PROTOCOL ACTIVE' : 'IDLE'}
            </div>
          )
        }))}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Digital Map Grid */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 p-8 rounded-[2.5rem] shadow-2xl relative overflow-hidden h-[500px] group">
          <div className="absolute inset-0 bg-[url('https://api.mapbox.com/styles/v1/mapbox/dark-v10/static/-77.0366,38.8972,12/1000x1000?access_token=pk.eyJ1IjoiYm90LWd1aWRlIiwiYSI6ImNrMnBqemV0MTAwMm0zYnBmZ3Z2Z3Z2Z3YifQ.dummy')] bg-cover opacity-20 contrast-125 grayscale" />
          
          {/* Animated Grid Lines */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-20" />

          {/* Bus Pointers */}
          <AnimatePresence>
            {busRoutes.map(b => (
              <motion.div 
                key={b.id}
                layoutId={b.id}
                initial={false}
                animate={{ 
                  x: Math.abs(b.lat % 1) * 600, 
                  y: Math.abs(b.lng % 1) * 400 
                }}
                className="absolute z-10 group/pin"
              >
                <div className="relative">
                  <div className="absolute -inset-4 bg-indigo-500/20 rounded-full animate-ping" />
                  <div className="w-4 h-4 bg-indigo-500 rounded-full border-2 border-white shadow-lg flex items-center justify-center relative">
                    <MapPin size={8} className="text-white" />
                  </div>
                  <div className="absolute left-6 top-1/2 -translate-y-1/2 opacity-0 group-hover/pin:opacity-100 transition-opacity whitespace-nowrap bg-slate-900 border border-slate-700 px-3 py-1.5 rounded-lg shadow-xl pointer-events-none">
                     <p className="text-[10px] font-black text-white">{b.id} - {b.route}</p>
                     <p className="text-[9px] text-indigo-400 font-bold">{b.speed}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end pointer-events-none">
             <div className="bg-slate-950/80 backdrop-blur-xl border border-slate-800 p-4 rounded-2xl">
               <div className="flex items-center text-xs font-bold text-white mb-2">
                 <Compass size={14} className="mr-2 text-indigo-400 animate-spin-slow" />
                 Telemetry Stream
               </div>
               <div className="space-y-1">
                 {busRoutes.map(b => (
                   <p key={b.id} className="text-[9px] font-mono text-slate-500">
                     <span className="text-indigo-500">[{b.id}]</span> {b.lat.toFixed(6)}, {b.lng.toFixed(6)}
                   </p>
                 ))}
               </div>
             </div>
             
             <div className="bg-indigo-600 text-white px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest shadow-lg shadow-indigo-600/30 border border-indigo-400/20">
               Live Transmission Logic
             </div>
          </div>
        </div>

        {/* System Diagnostics */}
        <div className="bg-slate-900 border border-slate-800 p-8 rounded-[2.5rem] shadow-2xl flex flex-col">
           <div className="flex items-center justify-between mb-8">
             <h3 className="text-xl font-bold text-white">Signal Intelligence</h3>
             <Radio className="text-emerald-500" size={24} />
           </div>
           
           <div className="space-y-6 flex-1">
             <div className="p-5 bg-slate-950/50 border border-slate-800 rounded-3xl group">
               <div className="flex items-center justify-between mb-4">
                 <div className="flex items-center">
                    <Activity size={16} className="text-indigo-400 mr-2" />
                    <span className="text-xs font-bold text-white">Socket Latency</span>
                 </div>
                 <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">12ms</span>
               </div>
               <div className="h-1 w-full bg-slate-900 rounded-full overflow-hidden">
                 <div className="h-full w-[95%] bg-emerald-500" />
               </div>
             </div>

             <div className="p-5 bg-slate-950/50 border border-slate-800 rounded-3xl group">
               <div className="flex items-center justify-between mb-4">
                 <div className="flex items-center">
                    <Navigation size={16} className="text-indigo-400 mr-2" />
                    <span className="text-xs font-bold text-white">Geo-Fence Status</span>
                 </div>
                 <span className="text-[10px] font-black text-indigo-400 uppercase tracking-widest text-right">ALL NODES SECURE</span>
               </div>
               <div className="h-1 w-full bg-slate-900 rounded-full overflow-hidden">
                 <div className="h-full w-[100%] bg-indigo-500" />
               </div>
             </div>

             <div className="mt-auto p-4 bg-emerald-600/10 border border-emerald-500/20 rounded-2xl flex items-center">
                <ShieldCheck size={20} className="text-emerald-500 mr-3" />
                <p className="text-[10px] text-slate-400 leading-tight">
                  Logistics Protocol NBS-4 verified. Encrypted telemetry active for all institutional branches.
                </p>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default LiveTracking;
