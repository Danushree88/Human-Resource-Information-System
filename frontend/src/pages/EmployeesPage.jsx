import { useState } from 'react'

const EMPLOYEES = [
  { id: 1, initials: 'AS', name: 'Arjun Sharma',   dept: 'Engineering',      role: 'Manager',          status: 'active',   join: 'Jan 2022',  email: 'arjun@workforce.com' },
  { id: 2, initials: 'DR', name: 'Danushree R',    dept: 'Engineering',      role: 'Software Engineer', status: 'active',   join: 'Mar 2024',  email: 'danushree@workforce.com' },
  { id: 3, initials: 'KP', name: 'Karan Patel',    dept: 'Engineering',      role: 'SDE-2',            status: 'active',   join: 'Jun 2023',  email: 'karan@workforce.com' },
  { id: 4, initials: 'EL', name: 'Elena Loft',     dept: 'Product',          role: 'Sr. Designer',     status: 'active',   join: 'Sep 2021',  email: 'elena@workforce.com' },
  { id: 5, initials: 'MK', name: 'Marcus Kim',     dept: 'Product',          role: 'Product Manager',  status: 'active',   join: 'Feb 2022',  email: 'marcus@workforce.com' },
  { id: 6, initials: 'SN', name: 'Sneha Nair',     dept: 'Human Resources',  role: 'HR Executive',     status: 'on-leave', join: 'Nov 2023',  email: 'sneha@workforce.com' },
  { id: 7, initials: 'RJ', name: 'Rohan Joshi',    dept: 'Finance',          role: 'Finance Analyst',  status: 'active',   join: 'Apr 2022',  email: 'rohan@workforce.com' },
  { id: 8, initials: 'PV', name: 'Priya Verma',    dept: 'Marketing',        role: 'Brand Lead',       status: 'active',   join: 'Aug 2020',  email: 'priya@workforce.com' },
  { id: 9, initials: 'AK', name: 'Aisha Khan',     dept: 'Engineering',      role: 'QA Engineer',      status: 'active',   join: 'Jul 2023',  email: 'aisha@workforce.com' },
  { id: 10, initials: 'TP', name: 'Tanmay Pillai', dept: 'Engineering',      role: 'DevOps Engineer',  status: 'notice',   join: 'Oct 2021',  email: 'tanmay@workforce.com' },
]

const DEPTS = ['All', 'Engineering', 'Product', 'Human Resources', 'Finance', 'Marketing']

const STATUS_STYLE = {
  active:   { bg: '#F0FDF4', color: '#16A34A', label: 'Active' },
  'on-leave': { bg: '#FFFBEB', color: '#D97706', label: 'On Leave' },
  notice:   { bg: '#FEF2F2', color: '#DC2626', label: 'Notice Period' },
}

export default function EmployeesPage() {
  const [search, setSearch] = useState('')
  const [dept, setDept] = useState('All')
  const [toast, setToast] = useState('')

  const filtered = EMPLOYEES.filter(e =>
    (dept === 'All' || e.dept === dept) &&
    (e.name.toLowerCase().includes(search.toLowerCase()) || e.dept.toLowerCase().includes(search.toLowerCase()))
  )

  function notify(msg) {
    setToast(msg)
    setTimeout(() => setToast(''), 2500)
  }

  return (
    <div>
      <div className="topbar">
        <span className="topbar-title">Employees</span>
        <div className="topbar-right">
          <input
            placeholder="🔍 Search employees..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{
              padding: '7px 14px', borderRadius: 20, border: '1px solid var(--border)',
              background: 'var(--bg)', fontSize: 13, outline: 'none', width: 220, fontFamily: 'inherit',
            }}
          />
          <button className="btn-primary" onClick={() => notify('Add Employee form coming soon')}>+ Add Employee</button>
        </div>
      </div>

      <div className="page">
        <div className="page-header">
          <h1>Employee Directory</h1>
          <p>{EMPLOYEES.length} employees across {DEPTS.length - 1} departments</p>
        </div>

        {/* Stats */}
        <div className="stats-row stats-4" style={{ marginBottom: 20 }}>
          <div className="stat-card">
            <div className="stat-label">Total <span className="stat-icon">👥</span></div>
            <div className="stat-value">500</div>
            <div className="stat-sub text-green">+3 this month</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Active <span className="stat-icon">✅</span></div>
            <div className="stat-value text-green">486</div>
            <div className="stat-sub">97.2% headcount</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">On Leave <span className="stat-icon">🏖️</span></div>
            <div className="stat-value text-amber">11</div>
            <div className="stat-sub">Today</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Notice Period <span className="stat-icon">⚠️</span></div>
            <div className="stat-value text-red">3</div>
            <div className="stat-sub">Exit this month</div>
          </div>
        </div>

        {/* Dept filter */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
          {DEPTS.map(d => (
            <button key={d} onClick={() => setDept(d)} style={{
              padding: '6px 14px', borderRadius: 20, fontSize: 12, fontWeight: 600,
              border: dept === d ? '1.5px solid #3D52A0' : '1px solid var(--border)',
              background: dept === d ? '#EEF2FF' : 'white',
              color: dept === d ? '#3D52A0' : 'var(--muted)',
              cursor: 'pointer', fontFamily: 'inherit',
            }}>{d}</button>
          ))}
        </div>

        {/* Table */}
        <div className="card">
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Employee</th>
                  <th>Department</th>
                  <th>Role</th>
                  <th>Joined</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(emp => {
                  const s = STATUS_STYLE[emp.status]
                  return (
                    <tr key={emp.id}>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                          <div style={{
                            width: 34, height: 34, borderRadius: '50%', background: '#E8EAF6',
                            color: '#3D52A0', fontSize: 11, fontWeight: 700,
                            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                          }}>{emp.initials}</div>
                          <div>
                            <div style={{ fontWeight: 600, fontSize: 13 }}>{emp.name}</div>
                            <div style={{ fontSize: 11, color: 'var(--muted)' }}>{emp.email}</div>
                          </div>
                        </div>
                      </td>
                      <td style={{ color: 'var(--muted)', fontSize: 13 }}>{emp.dept}</td>
                      <td style={{ fontSize: 13 }}>{emp.role}</td>
                      <td style={{ fontSize: 12, color: 'var(--muted)' }}>{emp.join}</td>
                      <td>
                        <span style={{ fontSize: 11, fontWeight: 600, padding: '3px 10px', borderRadius: 99, background: s.bg, color: s.color }}>
                          {s.label}
                        </span>
                      </td>
                      <td>
                        <div style={{ display: 'flex', gap: 6 }}>
                          <button className="btn-ghost" style={{ padding: '4px 10px', fontSize: 11 }}
                            onClick={() => notify(`Viewing ${emp.name}'s profile`)}>View</button>
                          <button className="btn-ghost" style={{ padding: '4px 10px', fontSize: 11 }}
                            onClick={() => notify(`Editing ${emp.name}'s record`)}>Edit</button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {toast && (
        <div className="toast">✓ {toast}</div>
      )}
    </div>
  )
}
