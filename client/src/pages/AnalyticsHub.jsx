import React from 'react';
import { useManagementStore } from '../services/managementStore';
import ModuleShell from '../components/ModuleShell';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer, BarChart, Bar, Cell,
  PieChart, Pie
} from 'recharts';
import { TrendingUp, Users, Wallet, School, ShieldCheck, Zap } from 'lucide-react';

const AnalyticsHub = () => {
  const { students, finances, expenses } = useManagementStore();

  const chartData = [
    { name: 'Jan', revenue: 42000, expenses: 8400, enrollment: 2800 },
    { name: 'Feb', revenue: 48000, expenses: 9200, enrollment: 2950 },
    { name: 'Mar', revenue: 54200, expenses: 12400, enrollment: 3100 },
  ];

  const pieData = [
    { name: 'Tuition', value: 85, color: '#4f46e5' },
    { name: 'Transport', value: 10, color: '#06b6d4' },
    { name: 'Misc', value: 5, color: '#10b981' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <ModuleShell 
        title="Institutional Intelligence Hub"
        description="Global data aggregation and performance analytics for school administration."
        stats={[
          { label: 'Global Enrollment', value: students.length, change: '+12%', trend: 'up' },
          { label: 'Net Yield', value: `$${(finances.totalRevenue - expenses.totalExpenses).toLocaleString()}`, change: '+7%', trend: 'up' },
          { label: 'System Logic', value: '100%', change: 'Optimal', trend: 'up' },
          { label: 'Cloud Buffer', value: 'Healthy', change: 'Synced', trend: 'up' },
        ]}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Financial Yield Matrix */}
        <div className="bg-slate-900 border border-slate-800 p-8 rounded-[2.5rem] shadow-2xl relative overflow-hidden group">
           <div className="flex items-center justify-between mb-8">
              <div>
                 <h3 className="text-xl font-bold text-white">Yield Matrix</h3>
                 <p className="text-slate-500 text-xs">Revenue vs Operational Outflow</p>
              </div>
              <Wallet className="text-emerald-500" size={24} />
           </div>
           
           <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorExp" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '16px' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Area type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={3} fill="url(#colorRev)" />
                <Area type="monotone" dataKey="expenses" stroke="#ef4444" strokeWidth={3} fill="url(#colorExp)" />
              </AreaChart>
            </ResponsiveContainer>
           </div>
        </div>

        {/* Enrollment Distribution */}
        <div className="bg-slate-900 border border-slate-800 p-8 rounded-[2.5rem] shadow-2xl overflow-hidden group flex flex-col">
           <div className="flex items-center justify-between mb-8">
              <div>
                 <h3 className="text-xl font-bold text-white">Enrollment Growth</h3>
                 <p className="text-slate-500 text-xs">Student onboarding velocity</p>
              </div>
              <Users className="text-indigo-400" size={24} />
           </div>
           
           <div className="h-[300px] w-full">
             <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                  <XAxis dataKey="name" stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
                  <YAxis stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '16px' }}
                    itemStyle={{ color: '#fff' }}
                    cursor={{ fill: '#1e293b', opacity: 0.4 }}
                  />
                  <Bar dataKey="enrollment" fill="#4f46e5" radius={[10, 10, 0, 0]} barSize={40} />
                </BarChart>
             </ResponsiveContainer>
           </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsHub;
