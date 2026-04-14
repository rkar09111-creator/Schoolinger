import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, Users, BookOpen, CreditCard, 
  Settings, LogOut, Bell, Search, Menu, 
  ChevronDown, GraduationCap, BarChart3, 
  MessageSquare, ShieldCheck, PanelLeftClose,
  Calendar, Bus, ShieldAlert, Book, Home,
  Coffee, HeartPulse, Terminal, Landmark, Warehouse,
  Building
} from 'lucide-react';
import { useManagementStore } from '../services/managementStore';


const springConfig = { type: "spring", stiffness: 300, damping: 30 };

const SidebarItem = ({ item, collapsed, level = 0 }) => {
  const [expanded, setExpanded] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const hasSubItems = item.subItems && item.subItems.length > 0;
  
  const isActive = location.pathname === item.path;
  const isChildActive = hasSubItems && item.subItems.some(sub => 
    location.pathname === sub.path || (sub.subItems && sub.subItems.some(ss => location.pathname === ss.path))
  );

  React.useEffect(() => {
    if (isChildActive) setExpanded(true);
  }, [isChildActive]);

  const handleToggle = (e) => {
    e.stopPropagation();
    if (hasSubItems) {
      setExpanded(!expanded);
    } else if (item.path) {
      navigate(item.path);
    }
  };

  const paddingLeft = level === 0 ? 'p-3' : level === 1 ? 'py-1.5 pl-11 pr-3' : 'py-1 pl-14 pr-3';

  return (
    <div className="space-y-1">
      <motion.button
        layout
        onClick={handleToggle}
        whileHover={{ x: collapsed ? 0 : 4 }}
        whileTap={{ scale: 0.98 }}
        className={`w-full flex items-center rounded-xl transition-all relative group ${paddingLeft} ${
          isActive || isChildActive
            ? 'bg-indigo-600/10 text-white' 
            : 'text-slate-400 hover:bg-slate-800/40 hover:text-slate-100'
        }`}
      >
        {(isActive || isChildActive) && (
          <motion.div 
            layoutId="activeGlow"
            className="absolute left-0 w-1 h-6 bg-indigo-500 rounded-r-full shadow-[0_0_15px_rgba(79,70,229,0.5)]"
          />
        )}

        {item.icon && level === 0 && (
          <motion.div layout className={collapsed ? 'mx-auto' : 'mr-3'}>
            <item.icon size={20} className={isActive ? 'text-indigo-400' : ''} />
          </motion.div>
        )}

        {level > 0 && !collapsed && (
          <div className="mr-3 flex items-center justify-center">
             <motion.div 
               animate={{ 
                 scale: isActive ? 1.5 : 1,
                 backgroundColor: isActive ? '#818cf8' : '#475569'
               }}
               className="w-1.5 h-1.5 rounded-full" 
             />
          </div>
        )}

        <AnimatePresence mode="wait">
          {!collapsed && (
            <motion.span 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className={`${level > 0 ? 'text-[12px] font-medium' : 'text-sm font-semibold'} tracking-wide flex-1 text-left whitespace-nowrap overflow-hidden text-ellipsis`}
            >
              {item.label}
            </motion.span>
          )}
        </AnimatePresence>

        {!collapsed && hasSubItems && (
          <motion.div 
            animate={{ rotate: expanded ? 180 : 0 }}
            transition={springConfig}
          >
            <ChevronDown size={14} className="opacity-40" />
          </motion.div>
        )}
      </motion.button>

      <AnimatePresence initial={false}>
        {!collapsed && expanded && hasSubItems && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={springConfig}
            className="space-y-1 overflow-hidden"
          >
            {item.subItems.map((sub, idx) => (
              <motion.div
                key={sub.label}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: idx * 0.03 }}
              >
                <SidebarItem 
                  item={sub} 
                  collapsed={collapsed} 
                  level={level + 1} 
                />
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const DashboardLayout = ({ children }) => {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { currentUser, logout } = useManagementStore();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const menuItems = [
    { 
      icon: LayoutDashboard, label: 'Dashboards', section: 'Main', allowedRoles: ['Student', 'Teacher', 'Admin', 'Superadmin'],
      subItems: [
        { label: 'Control Center', path: '/admin/dashboard' },
        { label: 'Campus Protocol', path: '/admin/campus', allowedRoles: ['Admin', 'Superadmin'] },
        { label: 'Real-time Analytics', path: '/admin/analytics', allowedRoles: ['Admin', 'Superadmin'] }
      ]
    },
    { 
      icon: Building, label: 'Ecosystem Controller', section: 'SaaS Master Hub', allowedRoles: ['Superadmin'],
      subItems: [
        { label: 'Global Registry', path: '/admin/saas/schools' },
        { label: 'License Audit', path: '/admin/saas/licenses' },
        { label: 'Infrastructure Node', path: '/admin/saas/terminal' },
        { label: 'Cross-Node Metrics', path: '/admin/saas/metrics' }
      ]
    },
    { 
      icon: Users, label: 'Student Management', section: 'Academic Core', allowedRoles: ['Teacher', 'Admin', 'Superadmin'],
      subItems: [
        { 
          label: 'Admissions & Intake', allowedRoles: ['Admin', 'Superadmin'],
          subItems: [
            { label: 'Application Pipeline', path: '/admin/students/admissions/new' },
            { label: 'Entrance Results', path: '/admin/students/admissions/results' },
            { label: 'Final Enrollment', path: '/admin/students/admissions/enroll' }
          ]
        },
        { label: 'Global Registry', path: '/admin/students/list', allowedRoles: ['Admin', 'Superadmin'] },
        { 
          label: 'Attendance Protocols', allowedRoles: ['Teacher', 'Admin', 'Superadmin'],
          subItems: [
            { label: 'Daily Matrix', path: '/admin/students/attendance/daily' },
            { label: 'Period-wise Audit', path: '/admin/students/attendance/period' },
            { label: 'Monthly Recap', path: '/admin/students/attendance/report' }
          ]
        },
        { label: 'Behavioral Radar', path: '/admin/students/behavior' },
        { label: 'Alumni Network', path: '/admin/students/alumni', allowedRoles: ['Admin', 'Superadmin'] }
      ]
    },
    { 
      icon: GraduationCap, label: 'Staff Matrix', section: 'Academic Core', allowedRoles: ['Admin', 'Superadmin'],
      subItems: [
        { label: 'Academic Faculty (Teachers)', path: '/admin/staff/teachers' },
        { label: 'Operations Personnel (Workers)', path: '/admin/staff/workers' },
        { label: 'Leave Protocol', path: '/admin/staff/leaves' },
        { label: 'Professional Feedback', path: '/admin/staff/feedback' }
      ]
    },
    { 
      icon: Calendar, label: 'Schedule Engine', section: 'Academic Core', allowedRoles: ['Student', 'Teacher', 'Admin', 'Superadmin'],
      subItems: [
        { label: 'Timetable AI', path: '/admin/academic/timetable' },
        { label: 'Substitute Planner', path: '/admin/academic/substitute', allowedRoles: ['Teacher', 'Admin', 'Superadmin'] },
        { label: 'Institutional Calendar', path: '/admin/academic/calendar' }
      ]
    },
    { 
      icon: BookOpen, label: 'Curriculum Control', section: 'Core Academic', allowedRoles: ['Teacher', 'Admin', 'Superadmin'],
      subItems: [
        { label: 'Grade & Sections', path: '/admin/academic/sections' },
        { label: 'Subject Mapping', path: '/admin/academic/subjects' },
        { label: 'Lesson Plan Audit', path: '/admin/academic/lesson-plans', allowedRoles: ['Teacher', 'Admin'] }
      ]
    },
    { 
      icon: ShieldAlert, label: 'Exams & Grading', section: 'Core Academic', allowedRoles: ['Student', 'Teacher', 'Admin', 'Superadmin'],
      subItems: [
        { label: 'Schedule Setup', path: '/admin/exams/schedule', allowedRoles: ['Admin', 'Superadmin'] },
        { label: 'Hall Ticket Matrix', path: '/admin/exams/tickets', allowedRoles: ['Student', 'Admin', 'Superadmin'] },
        { label: 'Marking Center', path: '/admin/exams/marking', allowedRoles: ['Teacher', 'Admin'] },
        { label: 'Result Engine & Ranking', path: '/admin/intel/ranks' }
      ]
    },
    { 
      icon: Landmark, label: 'Financial Matrix', section: 'Finance & Resource', allowedRoles: ['Admin', 'Superadmin'],
      subItems: [
        { 
          label: 'Fees & Payouts',
          subItems: [
            { label: 'Structure Setup', path: '/admin/finance/fees/structure' },
            { label: 'Live Collection', path: '/admin/finance/fees/collection' },
            { label: 'Defaulting Students', path: '/admin/finance/fees/defaulters' },
            { label: 'Scholarship Grant', path: '/admin/finance/fees/scholarships' }
          ]
        },
        { label: 'Payroll Protocol', path: '/admin/staff/payroll' },
        { label: 'Institutional Expenses', path: '/admin/finance/expenses' }
      ]
    },
    { 
      icon: Warehouse, label: 'Supply & Inventory', section: 'Finance & Resource', allowedRoles: ['Admin', 'Superadmin'],
      subItems: [
        { label: 'Asset Register', path: '/admin/inventory/assets' },
        { label: 'Purchase Orders', path: '/admin/inventory/purchase' },
        { label: 'Vendor Registry', path: '/admin/inventory/vendors' }
      ]
    },
    { 
      icon: Bus, label: 'Logistics Command', section: 'Life Support', allowedRoles: ['Admin', 'Superadmin'],
      subItems: [
        { label: 'Vehicle Fleet', path: '/admin/logistics/transport' },
        { label: 'Route GPS Tracking', path: '/admin/logistics/routes' },
        { label: 'Fuel & Maintenance', path: '/admin/logistics/maintenance' }
      ]
    },
    { 
      icon: Home, label: 'Hostel Matrix', section: 'Life Support', allowedRoles: ['Student', 'Admin', 'Superadmin'],
      subItems: [
        { label: 'Bed Allocation', path: '/admin/logistics/hostel/beds', allowedRoles: ['Admin', 'Superadmin'] },
        { label: 'Warden Log', path: '/admin/logistics/hostel/log', allowedRoles: ['Admin', 'Superadmin'] },
        { label: 'Hostel Attendance', path: '/admin/logistics/hostel/attendance' }
      ]
    },
    { 
      icon: Book, label: 'Library Engine', section: 'Life Support', allowedRoles: ['Student', 'Teacher', 'Admin', 'Superadmin'],
      subItems: [
        { label: 'Catalog Search', path: '/admin/logistics/library/catalog' },
        { label: 'Live Circulation', path: '/admin/logistics/library/issue', allowedRoles: ['Teacher', 'Admin', 'Superadmin'] },
        { label: 'Digital Archives', path: '/admin/logistics/library/digital' }
      ]
    },
    { 
      icon: HeartPulse, label: 'Wellness Radar', section: 'Security & Intelligence', allowedRoles: ['Student', 'Admin', 'Superadmin'],
      subItems: [
        { label: 'Mental Health Index', path: '/admin/intel/wellness' },
        { label: 'Medical Records', path: '/admin/intel/medical', allowedRoles: ['Admin', 'Superadmin'] }
      ]
    },
    { 
      icon: Terminal, label: 'Developer Protocols', section: 'System Architecture', allowedRoles: ['Superadmin'],
      subItems: [
        { label: 'Forensic Audit', path: '/admin/system/audit' },
        { label: 'Global Settings', path: '/admin/settings' },
        { label: 'Role Permissions', path: '/admin/system/roles' }
      ]
    }
  ];

  const filteredMenuItems = menuItems.filter(item => {
    if (!item.allowedRoles) return true;
    return item.allowedRoles.includes(currentUser?.role || 'Guest');
  }).map(item => ({
    ...item,
    subItems: item.subItems?.filter(sub => {
      if (!sub.allowedRoles) return true;
      return sub.allowedRoles.includes(currentUser?.role || 'Guest');
    })
  }));

  const sections = Array.from(new Set(filteredMenuItems.map(item => item.section)));

  return (
    <div className="flex h-screen bg-slate-950 text-slate-100 overflow-hidden font-sans">
      <motion.aside 
        layout
        initial={false}
        animate={{ width: collapsed ? 90 : 320 }}
        transition={springConfig}
        className="bg-slate-900 border-r border-slate-800 flex flex-col z-40 relative group/sidebar shadow-2xl"
      >
        <motion.button 
          layout
          onClick={() => setCollapsed(!collapsed)}
          className="absolute -right-3 top-20 w-6 h-6 bg-indigo-600 rounded-full flex items-center justify-center text-white border-2 border-slate-900 shadow-xl z-50 hover:bg-indigo-500 transition-colors"
        >
          <motion.div animate={{ rotate: collapsed ? 180 : 0 }}>
             <PanelLeftClose size={12} />
          </motion.div>
        </motion.button>

        <div className="p-6">
          <div className="flex items-center space-x-3 mb-8 overflow-hidden">
            <motion.div 
              layout
              className="min-w-[40px] h-10 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-indigo-600/20"
            >
              <ShieldCheck size={24} />
            </motion.div>
            {!collapsed && (
              <motion.span 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="font-black text-xl tracking-tighter uppercase whitespace-nowrap"
              >
                Schoolinger
              </motion.span>
            )}
          </div>

          {!collapsed && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative group mb-6"
            >
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-indigo-400 transition-colors" size={16} />
              <input 
                type="text" 
                placeholder="Search protocol map..." 
                className="w-full bg-slate-950/50 border border-slate-800 rounded-xl py-2.5 pl-10 pr-4 text-xs text-white placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-indigo-500/30 transition-all shadow-inner"
              />
            </motion.div>
          )}
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-2 space-y-8 no-scrollbar scroll-smooth">
          {sections.map(section => (
            <div key={section} className="space-y-2">
              {!collapsed && (
                <motion.h3 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-[10px] font-black text-slate-600 uppercase tracking-[0.3em] pl-3 mb-2"
                >
                  {section}
                </motion.h3>
              )}
              {filteredMenuItems.filter(i => i.section === section).map(item => (
                <SidebarItem 
                  key={item.label}
                  item={item}
                  collapsed={collapsed}
                />
              ))}
            </div>
          ))}
        </div>

        <div className="p-4 border-t border-slate-800 mt-auto bg-slate-900/80 backdrop-blur-sm">
          <button 
            onClick={handleLogout}
            className="w-full flex items-center p-3 rounded-xl text-slate-500 hover:bg-rose-500/10 hover:text-rose-500 transition-all group"
          >
            <LogOut size={20} className={collapsed ? 'mx-auto' : 'mr-3'} />
            {!collapsed && <span className="text-sm font-bold">Terminate Session</span>}
          </button>
        </div>
      </motion.aside>

      <div className="flex-1 flex flex-col relative overflow-hidden bg-slate-950">
        <header className="h-16 bg-slate-900/40 backdrop-blur-xl border-b border-slate-800 flex items-center justify-between px-8 z-30">
          <div className="flex items-center space-x-4">
             <h2 className="text-xs font-black text-slate-500 uppercase tracking-[0.2em]">Operational Console</h2>
          </div>

          <div className="flex items-center space-x-4">
            <motion.button  className="p-2 text-slate-400 hover:bg-slate-800 rounded-xl transition-all relative group">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-rose-500 rounded-full border-2 border-slate-900 ring-2 ring-rose-500/20 animate-pulse" />
            </motion.button>
            <div className="flex items-center space-x-3 pl-4 border-l border-slate-800">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-white leading-none">{currentUser?.name || 'Administrator'}</p>
                <p className="text-[10px] text-indigo-400 uppercase font-black tracking-widest mt-1">{currentUser?.role || 'Guest Node'}</p>
              </div>
              <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold border-2 border-slate-800 shadow-xl group hover:rotate-6 transition-transform">
                {currentUser?.avatar || 'AD'}
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-8 no-scrollbar scroll-smooth">
          {children}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
