import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { UserProvider, useUser } from './api/UserContext.jsx'
import Login from './pages/Login.jsx'
import Sidebar from './components/Sidebar.jsx'
import LeaveDashboard from './pages/LeaveDashboard.jsx'
import LeaveRequests from './pages/LeaveRequests.jsx'
import ApplyLeave from './pages/ApplyLeave.jsx'
import EmployeesPage from './pages/EmployeesPage.jsx'
import PayrollPage from './pages/PayrollPage.jsx'
import TeamPage from './pages/TeamPage.jsx'
import PerformancePage from './pages/PerformancePage.jsx'
import EmployeeTasks from './pages/EmployeeTasks.jsx'
import PayslipsPage from './pages/PayslipsPage.jsx'

function AppRoutes() {
  const { user } = useUser()
  if (!user) return <Login />
  return (
    <div className="layout">
      <Sidebar />
      <main className="main">
        <Routes>
          <Route path="/"            element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard"   element={<LeaveDashboard />} />
          <Route path="/requests"    element={<LeaveRequests />} />
          <Route path="/apply"       element={<ApplyLeave />} />
          <Route path="/employees"   element={<EmployeesPage />} />
          <Route path="/payroll"     element={<PayrollPage />} />
          <Route path="/team"        element={<TeamPage />} />
          <Route path="/performance" element={<PerformancePage />} />
          <Route path="/tasks"       element={<EmployeeTasks />} />
          <Route path="/payslips"    element={<PayslipsPage />} />
          <Route path="*"            element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </main>
    </div>
  )
}

export default function App() {
  return (
    <UserProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </UserProvider>
  )
}

