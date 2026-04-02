import { useNavigate, useLocation } from 'react-router-dom'
import { useUser } from '../api/UserContext.jsx'

const NAV = {
  hr:       [['📊','Dashboard','/dashboard'],['👥','Employees','/employees'],['📅','Leave','/requests'],['💰','Payroll','/payroll'],['💼','Recruitment','#'],['📈','Performance','#'],['⚙️','Settings','#']],
  manager:  [['📊','Dashboard','/dashboard'],['👥','My Team','/team'],['📅','Leave Requests','/requests'],['📈','Performance','/performance'],['💼','Recruitment','#'],['💰','Payroll','#']],
  employee: [['📊','Dashboard','/dashboard'],['✅','My Tasks','/tasks'],['📅','My Leave','/requests'],['💰','Payslips','/payslips'],['👤','My Profile','#']],
}
const LABEL = { hr: 'HR Information System', manager: 'Manager View', employee: 'Employee Portal' }

export default function Sidebar() {
  const { user, setUser } = useUser()
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const links = NAV[user.role]

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="product">WorkForce</div>
        <div className="tagline">{LABEL[user.role]}</div>
      </div>

      <div className="nav-section">
        {links.map(([icon, label, path]) => {
          const isActive = path !== '#' && pathname === path
          return (
            <button key={label}
              className={`nav-link ${isActive ? 'active' : ''}`}
              onClick={() => path !== '#' ? navigate(path) : null}
              style={{ cursor: path === '#' ? 'default' : 'pointer' }}>
              <span className="nav-icon">{icon}</span>
              {label}
            </button>
          )
        })}
      </div>

      <div className="sidebar-user">
        <div className="user-avatar">{user.initials}</div>
        <div>
          <div className="user-name">{user.name}</div>
          <div className="user-role">{user.department}</div>
        </div>
      </div>

      <button className="back-btn" onClick={() => setUser(null)}>← Back to Login</button>
    </aside>
  )
}
