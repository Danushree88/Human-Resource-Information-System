import { useState } from 'react'
import { useUser } from '../api/UserContext.jsx'

const ROLE_MAP = {
  hr:       { id: 1, name: 'Riya Anand',   role: 'hr',       department: 'Human Resources', initials: 'RA' },
  manager:  { id: 2, name: 'Arjun Sharma', role: 'manager',  department: 'Engineering',     initials: 'AS' },
  employee: { id: 3, name: 'Danushree R',  role: 'employee', department: 'Engineering',     initials: 'DR' },
}

export default function Login() {
  const { setUser } = useUser()
  const [selectedRole, setSelectedRole] = useState('hr')
  const [loading, setLoading] = useState(false)

  function handleLogin(e) {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      setUser(ROLE_MAP[selectedRole])
      setLoading(false)
    }, 600)
  }

  return (
    <div className="login-page">
      {/* Left panel — matches your dark navy Figma design */}
      <div className="login-left">
        <div>
          <div className="product-name">WorkForce</div>
          <div className="tagline">HR Management System</div>
        </div>

        <div className="login-tagline">
          <h2>"Manage your workforce<br/>efficiently"</h2>
          <p>Access is role-based and tailored to your responsibilities</p>
        </div>

        <div className="login-copyright">© 2026 WorkForce Inc.</div>
      </div>

      {/* Right panel — login form */}
      <div className="login-right">
        <div className="login-box">
          <h1>Welcome back 👋</h1>
          <p className="sub">Login to access your dashboard</p>

          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label>Email</label>
              <input type="email" placeholder="you@company.com" defaultValue="admin@workforce.com" />
            </div>
            <div className="form-group">
              <label>Password</label>
              <input type="password" defaultValue="••••••••" />
            </div>

            <div className="role-picker">
              <label>Login as</label>
              <div className="role-btns">
                {['hr', 'manager', 'employee'].map(r => (
                  <button key={r} type="button"
                    className={`role-btn ${selectedRole === r ? 'selected' : ''}`}
                    onClick={() => setSelectedRole(r)}>
                    {r === 'hr' ? 'HR' : r === 'manager' ? 'Manager' : 'Employee'}
                  </button>
                ))}
              </div>
            </div>

            <button type="submit" className="btn-login" disabled={loading}>
              {loading ? 'Logging in…' : 'Login →'}
            </button>
          </form>

          <div className="forgot">Forgot password?</div>
        </div>
      </div>
    </div>
  )
}
