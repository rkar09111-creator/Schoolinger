import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import DashboardLayout from './layouts/DashboardLayout';
import SuperAdminDashboard from './pages/SuperAdminDashboard';
import ModuleShell from './components/ModuleShell';
import StudentManagement from './pages/StudentManagement';
import StaffManagement from './pages/StaffManagement';
import LogisticsManagement from './pages/LogisticsManagement';
import FinanceManagement from './pages/FinanceManagement';
import AcademicManagement from './pages/AcademicManagement';
import CommunicationHub from './pages/CommunicationHub';
import LMSManagement from './pages/LMSManagement';
import WellnessRadar from './pages/WellnessRadar';
import AuditCenter from './pages/AuditCenter';
import LiveTracking from './pages/LiveTracking';
import AdmissionsPipeline from './pages/AdmissionsPipeline';
import AttendanceDaily from './pages/AttendanceDaily';
import ExpenseRegistry from './pages/ExpenseRegistry';
import ExamMatrix from './pages/ExamMatrix';
import AnalyticsHub from './pages/AnalyticsHub';
import CampusControl from './pages/CampusControl';
import StudentDashboard from './pages/StudentDashboard';
import TeacherDashboard from './pages/TeacherDashboard';
import AdminDashboard from './pages/AdminDashboard';
import SaaSControl from './pages/SaaSControl';
import DevTerminal from './pages/DevTerminal';
import LicenseManager from './pages/LicenseManager';
import SystemAudit from './pages/SystemAudit';
import { useManagementStore } from './services/managementStore';
import { mockData, getStatsForModule } from './services/mockData';

const PlaceholderPage = ({ title, description, headers = ['ID', 'Name', 'Status', 'Last Audit'], dataKey }) => (
  <ModuleShell 
    title={title} 
    description={description} 
    stats={getStatsForModule(title)}
    tableHeaders={headers}
    tableData={mockData[dataKey] || []} 
  />
);

function App() {
  const { currentUser } = useManagementStore();

  return (
    <Router>
      <Routes>
        <Route 
          path="/login" 
          element={!currentUser ? <Login /> : <Navigate to="/admin/dashboard" replace />} 
        />
        
        <Route 
          path="/admin/*" 
          element={
            currentUser ? (
              <DashboardLayout>
                <Routes>
                  <Route path="dashboard" element={
                    currentUser?.role === 'Student' ? <StudentDashboard /> :
                    currentUser?.role === 'Teacher' ? <TeacherDashboard /> :
                    currentUser?.role === 'Admin' ? <AdminDashboard /> :
                    <SuperAdminDashboard />
                  } />
                  
                  {/* 🔋 PRIMARY FUNCTIONAL ENGINES */}
                  <Route path="students/list" element={<StudentManagement />} />
                  <Route path="staff/teachers" element={<StaffManagement />} />
                  <Route path="staff/workers" element={<StaffManagement />} />
                  
                  {/* 💰 FINANCE & REVENUE */}
                  <Route path="finance/fees/collection" element={<FinanceManagement />} />
                  <Route path="finance/fees/structure" element={<PlaceholderPage title="Fee Structure" description="Academic tier configuration" />} />
                  <Route path="finance/expenses" element={<ExpenseRegistry />} />

                  {/* 📝 ACADEMIC, RANKING & LMS */}
                  <Route path="intel/ranks" element={<AcademicManagement />} />
                  <Route path="academic/lms" element={<LMSManagement />} />
                  <Route path="exams/schedule" element={<ExamMatrix />} />
                  <Route path="exams/results" element={<AcademicManagement />} />
                  
                  {/* 🚌 LOGISTICS & REAL-TIME (LAYER 4) */}
                  <Route path="logistics/transport" element={<LogisticsManagement />} />
                  <Route path="logistics/routes" element={<LiveTracking />} />
                  
                  {/* 🧠 INTELLIGENCE & SECURITY (LAYER 3) */}
                  <Route path="intel/wellness" element={<WellnessRadar />} />
                  <Route path="system/audit" element={<SystemAudit />} />
                  
                  {/* 📢 COMMUNICATION & PROTOCOLS (LAYER 2) */}
                  <Route path="system/announcements" element={<CommunicationHub />} />
                  <Route path="communication/broadcasts" element={<CommunicationHub />} />
                  
                  {/* 🎓 STUDENT SUITE */}
                  <Route path="students/admissions/new" element={<AdmissionsPipeline />} />
                  <Route path="students/attendance/daily" element={<AttendanceDaily />} />
                  
                  {/* 🛡️ INFRASTRUCTURE & ANALYTICS */}
                  <Route path="campus" element={<CampusControl />} />
                  <Route path="analytics" element={<AnalyticsHub />} />
                  
                  <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />
                  {/* 🌍 SAAS MASTER HUB (SUPERADMIN ONLY) */}
                  <Route path="saas/schools" element={<SaaSControl />} />
                  <Route path="saas/terminal" element={<DevTerminal />} />
                  <Route path="saas/licenses" element={<LicenseManager />} />
                </Routes>
              </DashboardLayout>
            ) : (
              <Navigate to="/login" replace />
            )
          } 
        />

        <Route path="/" element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
