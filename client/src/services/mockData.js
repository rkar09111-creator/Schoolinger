/**
 * Professional-grade Mock Data Service for Institutional OS
 */

export const mockData = {
  admissions: [
    { id: 'APP-2024-001', name: 'John Smith', grade: '10-A', status: 'Pending Review', date: '2024-04-01' },
    { id: 'APP-2024-002', name: 'Emma Watson', grade: '09-B', status: 'Approved', date: '2024-04-02' },
    { id: 'APP-2024-003', name: 'Robert Downey', grade: '11-C', status: 'Rejected', date: '2024-04-03' },
  ],
  studentList: [
    { id: 'ST-1001', name: 'Alice Cooper', grade: '10-A', contact: '+1 234 567 890', attendance: '94%' },
    { id: 'ST-1002', name: 'Bob Marley', grade: '10-A', contact: '+1 234 567 891', attendance: '88%' },
    { id: 'ST-1003', name: 'Charlie Puth', grade: '09-B', contact: '+1 234 567 892', attendance: '99%' },
  ],
  payroll: [
    { id: 'EMP-001', name: 'Dr. Sarah Wilson', role: 'Principal', base: '$8,500', total: '$9,200', status: 'Disbursed' },
    { id: 'EMP-005', name: 'Prof. Mike Ross', role: 'HOD Science', base: '$6,000', total: '$6,450', status: 'Pending' },
    { id: 'EMP-012', name: 'Jane Doe', role: 'Accountant', base: '$4,500', total: '$4,800', status: 'Disbursed' },
  ],
  fees: [
    { id: 'INV-7701', student: 'Alice Cooper', amount: '$1,200', type: 'Tuition', status: 'Paid', date: '2024-03-25' },
    { id: 'INV-7702', student: 'Bob Marley', amount: '$450', type: 'Transport', status: 'Overdue', date: '2024-03-10' },
    { id: 'INV-7703', student: 'Charlie Puth', amount: '$1,200', type: 'Tuition', status: 'Paid', date: '2024-03-28' },
  ],
  transport: [
    { route: 'BR-01 North', driver: 'Sam Driver', capacity: '40/40', status: 'On Route', lastStop: 'Station Plaza' },
    { route: 'BR-02 East', driver: 'Bill Gates', capacity: '32/40', status: 'Maintenance', lastStop: 'Terminal 5' },
    { route: 'BR-03 South', driver: 'Elon Mask', capacity: '15/20', status: 'On Route', lastStop: 'Ocean Avenue' },
  ]
};

export const getStatsForModule = (moduleName) => {
  const statsMapping = {
    'Admissions': [
      { label: 'Total Applications', value: '482', change: '+12%', trend: 'up' },
      { label: 'Pending Review', value: '24', change: '-5%', trend: 'down' },
      { label: 'Approval Rate', value: '92.4%', change: '+2%', trend: 'up' },
      { label: 'Rejected (L30D)', value: '12', change: '+1', trend: 'up' },
    ],
    'Student Directory': [
      { label: 'Active Students', value: '1,284', change: '+45', trend: 'up' },
      { label: 'New Enrolls', value: '12', change: '+2', trend: 'up' },
      { label: 'Average Attendance', value: '94.2%', change: '+1.5%', trend: 'up' },
      { label: 'Dropout Risk', value: '3', change: '-1', trend: 'down' },
    ],
    'Payroll Protocol': [
      { label: 'Total Staff', value: '84', change: '0', trend: 'up' },
      { label: 'Monthly Disbursement', value: '$420,500', change: '+$12k', trend: 'up' },
      { label: 'Pending Payouts', value: '2', change: '-4', trend: 'down' },
      { label: 'Advance Requests', value: '5', change: '+2', trend: 'up' },
    ],
    'Fee Ledgers': [
      { label: 'Total Collection', value: '$1.2M', change: '+$45k', trend: 'up' },
      { label: 'Outstanding Balance', value: '$84,000', change: '-$5k', trend: 'down' },
      { label: 'Online Payments', value: '85%', change: '+5%', trend: 'up' },
      { label: 'Late Fee Accrued', value: '$2,400', change: '+$200', trend: 'up' },
    ]
  };
  return statsMapping[moduleName] || [
    { label: `${moduleName} Total`, value: '1,240', change: '+10%', trend: 'up' },
    { label: 'Active State', value: 'Active', change: 'Stable', trend: 'up' },
    { label: 'Operational Nodes', value: '12', change: '+1', trend: 'up' },
    { label: 'Response Protocol', value: '99.9%', change: '0%', trend: 'up' },
  ];
};
