import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useManagementStore } from '../services/managementStore';
import { 
  School, Lock, ArrowRight, ShieldCheck, 
  UserCircle, Zap, ShieldAlert, Users, 
  GraduationCap, Eye, EyeOff, ChevronRight,
  Globe, Shield
} from 'lucide-react';

const ROLE_CONFIG = {
  'student': { label: 'Student', icon: Users, placeholder: 'e.g. ST-2024-001', idLabel: 'Admission Number', color: 'indigo' },
  'teacher': { label: 'Teacher', icon: GraduationCap, placeholder: 'e.g. EMP-102', idLabel: 'Employee ID', color: 'emerald' },
  'admin': { label: 'Admin', icon: ShieldCheck, placeholder: 'e.g. admin@schoolinger.com', idLabel: 'Admin Email', color: 'amber' },
  'superadmin': { label: 'Super Admin', icon: ShieldAlert, placeholder: 'e.g. root@schoolinger.com', idLabel: 'Root Identity', color: 'rose' },
};

const Login = () => {
  const [role, setRole] = useState('student');
  const [id, setId] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const login = useManagementStore(state => state.login);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulated Latency Protocol
    setTimeout(() => {
      login({
        id: id || 'EMP-102',
        name: role === 'student' ? 'Alice Cooper' : 'Administrator',
        role: role.charAt(0).toUpperCase() + role.slice(1),
        avatar: role.charAt(0).toUpperCase() + role.charAt(1).toUpperCase()
      });
      navigate('/admin/dashboard');
    }, 1500);
  };

  const activeConfig = ROLE_CONFIG[role];

  return (
    <div className="min-h-screen bg-slate-950 flex font-sans selection:bg-indigo-500/30">
      
      {/* --- LEFT WING: INSTITUTIONAL BRANDING (DESKTOP ONLY) --- */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-slate-900 overflow-hidden border-r border-slate-800">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,_var(--tw-gradient-stops))] from-indigo-500/10 via-transparent to-transparent" />
        <div className="absolute inset-0 bg-[conic-gradient(from_0deg_at_50%_50%,_var(--tw-gradient-stops))] from-slate-900 via-slate-900 to-indigo-900/20" />
        
        {/* Animated Mesh Gradients */}
        <motion.div 
           animate={{ 
             scale: [1, 1.2, 1],
             rotate: [0, 90, 0]
           }} 
           transition={{ duration: 20, repeat: Infinity }}
           className="absolute top-[-20%] left-[-20%] w-[80%] h-[80%] bg-indigo-600/10 rounded-full blur-[120px]" 
        />
        
        <div className="relative z-10 p-16 flex flex-col justify-between h-full w-full">
          <div>
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center space-x-3 mb-12"
            >
              <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-2xl shadow-indigo-600/40 border-t border-white/20">
                <School size={28} />
              </div>
              <span className="text-2xl font-black text-white tracking-tighter uppercase italic">Schoolinger<span className="text-indigo-500">.</span></span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h2 className="text-6xl font-black text-white leading-[1.1] tracking-tighter mb-8 max-w-lg">
                The Operating System for <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-emerald-400">Institutional Excellence.</span>
              </h2>
              <p className="text-slate-400 text-lg leading-relaxed max-w-md">
                Empowering administrators with real-time intelligence, seamless logistics, and data-driven academic governance.
              </p>
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="grid grid-cols-2 gap-8"
          >
            {[
              { label: 'Cloud Up-time', value: '99.99%', icon: Globe },
              { label: 'Encrypted Data', value: 'AES-256', icon: Shield },
            ].map((stat, i) => (
              <div key={i} className="space-y-2">
                <div className="flex items-center text-xs font-black text-slate-500 uppercase tracking-widest">
                  <stat.icon size={14} className="mr-2 text-indigo-500" />
                  {stat.label}
                </div>
                <div className="text-3xl font-black text-white tracking-tighter">{stat.value}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* --- RIGHT WING: AUTHENTICATION HUB --- */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 md:p-16 relative">
        <div className="w-full max-w-[440px] space-y-10">
          
          <div className="lg:hidden text-center mb-10">
            <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center text-white mx-auto mb-4 shadow-xl">
              <School size={32} />
            </div>
            <h1 className="text-3xl font-black text-white tracking-tighter">Schoolinger<span className="text-indigo-500">.</span></h1>
          </div>

          <div className="space-y-2">
            <h3 className="text-3xl font-black text-white tracking-tighter">Institutional Login.</h3>
            <p className="text-slate-500 text-sm font-medium">Select your node protocol to access the command center.</p>
          </div>

          {/* 4-Tier Role Protocol Selector */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {Object.entries(ROLE_CONFIG).map(([key, config], i) => (
              <motion.button
                key={key}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 + 0.5 }}
                type="button"
                onClick={() => setRole(key)}
                className={`flex flex-col items-center justify-center p-4 rounded-2xl border transition-all duration-300 ${
                  role === key 
                    ? 'bg-slate-900 border-indigo-500/50 text-white shadow-2xl shadow-indigo-500/10' 
                    : 'bg-slate-950/50 border-slate-800 text-slate-500 hover:border-slate-700'
                }`}
              >
                <config.icon size={20} className={role === key ? 'text-indigo-500 mb-2' : 'text-slate-600 mb-2'} />
                <span className="text-[10px] font-black uppercase tracking-widest">{config.label}</span>
              </motion.button>
            ))}
          </div>

          {/* Authentication Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <AnimatePresence mode="wait">
              <motion.div 
                key={role}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.02 }}
                className="space-y-6"
              >
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] ml-1">
                    {activeConfig.idLabel}
                  </label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none text-slate-600 group-focus-within:text-indigo-500 transition-colors">
                      <UserCircle size={22} />
                    </div>
                    <input 
                      required
                      value={id}
                      onChange={(e) => setId(e.target.value)}
                      type="text"
                      placeholder={activeConfig.placeholder}
                      className="w-full bg-slate-900 border border-slate-800 text-white placeholder-slate-700 rounded-2xl py-5 pl-14 pr-4 focus:outline-none focus:border-indigo-500/50 transition-all font-medium"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-center px-1">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Security Cipher</label>
                  </div>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none text-slate-600 group-focus-within:text-indigo-500 transition-colors">
                      <Lock size={22} />
                    </div>
                    <input 
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••"
                      className="w-full bg-slate-900 border border-slate-800 text-white placeholder-slate-700 rounded-2xl py-5 pl-14 pr-14 focus:outline-none focus:border-indigo-500/50 transition-all font-medium"
                    />
                    <button 
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-5 flex items-center text-slate-600 hover:text-indigo-400 transition-colors"
                    >
                      {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="flex items-center justify-between px-1">
              <label className="flex items-center text-xs font-bold text-slate-500 cursor-pointer group">
                <input type="checkbox" className="w-4 h-4 rounded border-slate-800 bg-slate-950 text-indigo-600 focus:ring-indigo-500 focus:ring-offset-slate-950 mr-3" />
                Keep Node Active
              </label>
              <button type="button" className="text-xs font-bold text-indigo-500 hover:text-indigo-400 transition-colors">Emergency Reset</button>
            </div>

            <button 
              type="submit"
              disabled={isLoading}
              className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-black py-5 rounded-2xl shadow-xl shadow-indigo-600/20 transition-all flex items-center justify-center space-x-3 group relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_2s_infinite] pointer-events-none" />
              {isLoading ? (
                <div className="flex items-center space-x-2">
                  <Zap size={20} className="animate-spin text-indigo-300" />
                  <span className="uppercase tracking-[0.2em] text-xs">Decrypting Hub Access...</span>
                </div>
              ) : (
                <>
                  <span className="uppercase tracking-[0.2em] text-xs">Authenticate Identity</span>
                  <ChevronRight size={20} className="group-hover:translate-x-2 transition-transform" />
                </>
              )}
            </button>
          </form>

          <p className="text-center text-slate-600 text-xs font-bold uppercase tracking-widest leading-relaxed">
             Security Breach? <span className="text-indigo-500 cursor-pointer hover:underline">Revoke All System Access</span>
             <br />
             <span className="mt-2 block opacity-40">v2.4.0-Stable // institutional_mesh_active</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
