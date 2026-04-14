import React from 'react';
import { motion } from 'framer-motion';
import { 
  CreditCard, Check, X, Shield, 
  Zap, Star, Settings, ArrowRight
} from 'lucide-react';

const LicenseManager = () => {
  const plans = [
    {
      name: 'Standard Node',
      price: '$150',
      period: '/month',
      description: 'Essential institutional management for small to medium campuses.',
      icon: Shield,
      color: 'text-slate-400',
      bgColor: 'bg-slate-900',
      borderColor: 'border-slate-800',
      features: [
        { name: 'Up to 500 Students', included: true },
        { name: 'Basic Academic Core', included: true },
        { name: 'Standard Support', included: true },
        { name: 'Financial Ledger', included: false },
        { name: 'Custom Domain', included: false }
      ]
    },
    {
      name: 'Pro Interface',
      price: '$250',
      period: '/month',
      description: 'Advanced protocols for scaling educational infrastructures.',
      icon: Zap,
      color: 'text-indigo-400',
      bgColor: 'bg-indigo-950/20',
      borderColor: 'border-indigo-500/30',
      popular: true,
      features: [
        { name: 'Up to 2,000 Students', included: true },
        { name: 'Full Academic Core', included: true },
        { name: 'Priority 24/7 Support', included: true },
        { name: 'Financial Ledger Hub', included: true },
        { name: 'Custom Domain', included: false }
      ]
    },
    {
      name: 'Enterprise Logic',
      price: '$450',
      period: '/month',
      description: 'Unlimited ecosystem scaling for multi-branch organizations.',
      icon: Star,
      color: 'text-amber-400',
      bgColor: 'bg-amber-950/10',
      borderColor: 'border-amber-500/20',
      features: [
        { name: 'Unlimited Students', included: true },
        { name: 'AI Timetable Engine', included: true },
        { name: 'Dedicated Account Admin', included: true },
        { name: 'Advanced Ledger & Payroll', included: true },
        { name: 'Custom Domain & Branding', included: true }
      ]
    }
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-white tracking-tighter italic">License & Revenue Logic<span className="text-amber-500">.</span></h1>
          <p className="text-slate-500 text-sm font-bold uppercase tracking-widest mt-1">SaaS Tier Configuration Engine</p>
        </div>
        <div className="flex items-center space-x-3 bg-slate-900 border border-slate-800 p-2 rounded-2xl shadow-inner">
           <button className="px-5 py-2.5 border border-slate-800 text-slate-400 text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-slate-800 transition-all flex items-center">
              <Settings size={14} className="mr-2" /> Global Config
           </button>
           <button className="px-5 py-2.5 bg-amber-600 hover:bg-amber-500 text-white text-[10px] font-black uppercase tracking-widest rounded-xl shadow-lg shadow-amber-600/20 transition-all">
              Commit Changes
           </button>
        </div>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-[2.5rem] p-8 shadow-3xl text-center max-w-2xl mx-auto mb-12 relative overflow-hidden">
         <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
            <CreditCard size={120} />
         </div>
         <h3 className="text-2xl font-black text-white tracking-tighter mb-4">SaaS Monetization Engine</h3>
         <p className="text-slate-500 font-bold leading-relaxed text-sm">
           Define the ecosystem pricing tiers below. Modifying these limits will instantly reflect across the global billing protocol for all newly onboarded institutional nodes. 
         </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {plans.map((plan, i) => (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            key={i} 
            className={`relative p-8 rounded-[2.5rem] border ${plan.bgColor} ${plan.borderColor} transition-all duration-300 hover:scale-[1.02] shadow-2xl overflow-hidden`}
          >
            {plan.popular && (
              <div className="absolute top-0 inset-x-0">
                <div className="bg-indigo-500 py-1.5 text-center">
                  <span className="text-[10px] font-black text-white uppercase tracking-[0.2em]">Highest Adoption Rate</span>
                </div>
              </div>
            )}
            
            <div className={`mt-4 mb-8 ${plan.popular ? 'pt-4' : ''}`}>
              <div className="flex items-center space-x-3 mb-4">
                <div className={`p-2 rounded-xl bg-slate-950 border border-white/5 shadow-inner ${plan.color}`}>
                  <plan.icon size={20} />
                </div>
                <h3 className="text-xl font-black text-white tracking-tight">{plan.name}</h3>
              </div>
              <p className="text-slate-500 text-xs font-bold leading-relaxed min-h-[40px]">{plan.description}</p>
            </div>

            <div className="mb-8 pb-8 border-b border-white/10 flex items-baseline space-x-2">
               <span className="text-4xl font-black text-white tracking-tighter">{plan.price}</span>
               <span className="text-sm font-bold text-slate-500 uppercase tracking-widest">{plan.period}</span>
            </div>

            <div className="space-y-4 mb-8">
              {plan.features.map((feature, idx) => (
                <div key={idx} className="flex items-center">
                  <div className={`mr-4 w-5 h-5 rounded-full flex items-center justify-center border ${
                    feature.included 
                      ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-500' 
                      : 'bg-slate-900 border-slate-800 text-slate-600'
                  }`}>
                    {feature.included ? <Check size={12} /> : <X size={12} />}
                  </div>
                  <span className={`text-sm font-bold ${feature.included ? 'text-slate-300' : 'text-slate-600 line-through'}`}>
                    {feature.name}
                  </span>
                </div>
              ))}
            </div>

            <button className={`w-full py-4 rounded-xl text-xs font-black uppercase tracking-widest transition-all flex items-center justify-center space-x-2 ${
              plan.popular 
                ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-xl shadow-indigo-600/20' 
                : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
            }`}>
              <span>Manage Logic</span>
              <ArrowRight size={14} />
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default LicenseManager;
