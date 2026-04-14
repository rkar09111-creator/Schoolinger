import { create } from 'zustand';

export const useManagementStore = create((set) => ({
  // --- SESSION STATE ---
  currentUser: null, // { id, name, role, avatar }

  login: (userData) => set({ currentUser: userData }),
  logout: () => set({ currentUser: null }),

  // --- SAAS VENDOR DATA (DEVELOPER LEVEL) ---
  // Schools/Customers who are 'Admins' of their own instances
  customers: [
    { id: 'CUST-001', schoolName: 'St. Xavier High', adminName: 'Mark Winston', plan: 'Enterprise', mrr: 450, status: 'Active', members: 1240, health: 98, region: 'East Wing' },
    { id: 'CUST-002', schoolName: 'Global International', adminName: 'Sarah Jenkins', plan: 'Pro', mrr: 250, status: 'Active', members: 850, health: 92, region: 'West Wing' },
    { id: 'CUST-003', schoolName: 'Oakridge Academy', adminName: 'Robert Fox', plan: 'Standard', mrr: 150, status: 'Suspended', members: 500, health: 45, region: 'North Wing' },
  ],

  saasEvents: [
    { id: 'EV-1', type: 'Onboarding', target: 'St. Jude Academy', actor: 'Superadmin', timestamp: '2024-03-13 10:30' },
    { id: 'EV-2', type: 'Security', target: 'Oakridge Academy', content: 'Node suspended due to payment failure', actor: 'System', timestamp: '2024-03-12 14:20' },
    { id: 'EV-3', type: 'License', target: 'Global International', content: 'Upgraded to Pro Tier', actor: 'Admin', timestamp: '2024-03-11 09:15' },
  ],

  infrastructure: {
    cpuLoad: '24%',
    ramUsage: '4.2GB / 16GB',
    activeConnections: 1280,
    apiLatency: '12ms',
    uptime: '99.998%'
  },

  // --- INSTITUTIONAL DATA (CUSTOMER LEVEL - ADMIN CONTROLLED) ---
  students: [
    { id: 'ST-1001', name: 'Alice Cooper', grade: '10-A', contact: '+1 234 567 890', attendance: '94%', status: 'Active', balance: 1200 },
    { id: 'ST-1002', name: 'Bob Marley', grade: '10-A', contact: '+1 234 567 891', attendance: '88%', status: 'Probation', balance: 450 },
    { id: 'ST-1003', name: 'Charlie Puth', grade: '09-B', contact: '+1 234 567 892', attendance: '99%', status: 'Active', balance: 0 },
  ],
  
  staff: [
    { id: 'EMP-001', name: 'Dr. Sarah Wilson', role: 'Teacher', department: 'Science', salary: '$8,500', status: 'Active' },
    { id: 'EMP-010', name: 'Sam Security', role: 'Worker', department: 'Security', salary: '$2,500', status: 'On Shift' },
  ],

  admissions: [
    { id: 'ADM-201', name: 'David Bowie', grade: '10-A', status: 'Enquiry', date: '2024-03-12' },
    { id: 'ADM-202', name: 'Freddie Mercury', grade: '09-B', status: 'Interview', date: '2024-03-11' },
    { id: 'ADM-203', name: 'Mick Jagger', grade: '11-C', status: 'Entrance Exam', date: '2024-03-10' },
  ],

  attendanceRecords: {
    '2024-03-12': { 'ST-1001': 'Present', 'ST-1002': 'Absent', 'ST-1003': 'Present' }
  },

  finances: {
    totalRevenue: 54200,
    ledger: [
      { id: 'TX-9901', student: 'Alice Cooper', amount: 500, type: 'Tuition', method: 'UPI', date: '2024-03-10' },
    ]
  },

  expenses: {
    totalExpenses: 12400,
    ledger: [
      { id: 'EXP-4401', title: 'Campus Power Bill', amount: 1200, category: 'Utilities', date: '2024-03-05' },
      { id: 'EXP-4402', title: 'Laboratory Reagents', amount: 850, category: 'Academic', date: '2024-03-08' },
    ]
  },

  announcements: [
    { id: 'MSG-01', title: 'Global Platform Update', content: 'Schoolinger OS v2.5 now supports multi-tenant SaaS controls.', priority: 'High', date: '2024-03-12' },
  ],

  // --- ACTIONS ---

  // Vendor (Super Admin) Actions
  onboardCustomer: (schoolData) => set((state) => ({
    customers: [...state.customers, { ...schoolData, id: `CUST-${Date.now()}`, status: 'Active', health: 100 }],
    saasEvents: [{ id: `EV-${Date.now()}`, type: 'Onboarding', target: schoolData.schoolName, actor: 'Superadmin', timestamp: new Date().toISOString() }, ...state.saasEvents]
  })),

  suspendCustomer: (id) => set((state) => ({
    customers: state.customers.map(c => c.id === id ? { ...c, status: 'Suspended' } : c),
    saasEvents: [{ id: `EV-${Date.now()}`, type: 'Security', target: id, content: 'Manual suspension', actor: 'Superadmin', timestamp: new Date().toISOString() }, ...state.saasEvents]
  })),

  // Customer (Admin) Actions
  updateAdmissionStatus: (id, status) => set((state) => ({
    admissions: state.admissions.map(a => a.id === id ? { ...a, status } : a)
  })),

  approveAdmission: (admissionId) => set((state) => {
    const admission = state.admissions.find(a => a.id === admissionId);
    if (!admission) return state;
    return {
      admissions: state.admissions.filter(a => a.id !== admissionId),
      students: [...state.students, { 
        id: `ST-${Date.now()}`, name: admission.name, grade: admission.grade, contact: 'N/A', attendance: '100%', status: 'Active', balance: 5000 
      }]
    };
  }),

  markAttendance: (date, studentId, status) => set((state) => ({
    attendanceRecords: {
      ...state.attendanceRecords,
      [date]: { ...state.attendanceRecords[date], [studentId]: status }
    }
  })),

  recordPayment: (payment) => set((state) => ({
    finances: {
      ...state.finances,
      totalRevenue: state.finances.totalRevenue + payment.amount,
      ledger: [{ ...payment, id: `TX-${Date.now()}`, date: new Date().toISOString().split('T')[0] }, ...state.finances.ledger]
    }
  }))
}));
