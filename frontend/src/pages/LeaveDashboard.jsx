import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useUser } from '../api/UserContext.jsx'
import { api } from '../api/client.js'

function Toast({ msg, onClose }) {
  return <div className="toast">✓ {msg} <button onClick={onClose} style={{marginLeft:8,opacity:.6,cursor:'pointer',background:'none',border:'none',color:'white'}}>✕</button></div>
}

// ── HR Dashboard ─────────────────────────────────────────────────────────────
function HRView({ user }) {
  const [stats, setStats]     = useState({})
  const [requests, setRequests] = useState([])
  const [toast, setToast]     = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    api.getStats(user).then(setStats)
    api.getLeaveRequests(user).then(setRequests)
  }, [user])

  async function act(id, action) {
    await api.actionRequest(user, id, { action, comment: '' })
    api.getLeaveRequests(user).then(setRequests)
    api.getStats(user).then(setStats)
    setToast(`Request ${action}`)
    setTimeout(() => setToast(''), 3000)
  }

  const pending = requests.filter(r => r.status === 'pending')

  return (
    <div>
      {/* Top bar */}
      <div className="topbar">
        <span className="topbar-title">Dashboard</span>
        <div className="topbar-right">
          <div className="search-box">🔍 Search employees...</div>
          <div className="notif-btn">🔔<span className="notif-badge">{pending.length || 4}</span></div>
          <div style={{fontSize:13,color:'var(--muted)'}}>?</div>
        </div>
      </div>

      <div className="page">
        <div style={{marginBottom:20}}>
          <h2 style={{fontSize:14,color:'var(--muted)',fontWeight:400}}>Good morning, Riya 👋</h2>
          <p style={{fontSize:12,color:'var(--muted)',marginTop:2}}>Wednesday, April 1, 2026 — {pending.length + 8} items need your attention</p>
        </div>

        {/* Org health alerts */}
        <div className="card mb-4" style={{marginBottom:16}}>
          <div className="card-header"><h3>⚠️ Organization Health & Risks</h3></div>
          <div className="card-body">
            <div className="alert-row red">
              <p className="red-text">⚠ 3 employees missing compliance training</p>
              <span className="alert-link">Review now →</span>
            </div>
            <div className="alert-row yellow">
              <p className="yellow-text">⚠ Payroll processing delayed by 2 days</p>
              <span className="alert-link">Check status →</span>
            </div>
            <div className="alert-row yellow" style={{marginBottom:0}}>
              <p className="yellow-text">⚠ High leave spike in Engineering (↑ 20% this week)</p>
              <span className="alert-link">View details →</span>
            </div>
          </div>
        </div>

        {/* Stat cards */}
        <div className="stats-row stats-4" style={{marginBottom:16}}>
          <div className="stat-card">
            <div className="stat-label">Total Employees <span className="stat-icon">👥</span></div>
            <div className="stat-value">500</div>
            <div className="stat-sub text-green">+3 this month</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Attrition Rate <span className="stat-icon">📈</span></div>
            <div className="stat-value text-green">2.8%</div>
            <div className="stat-sub text-green">↓ 1.2% vs last quarter</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Pending Leaves <span className="stat-icon">📅</span></div>
            <div className="stat-value text-amber">{stats.pending ?? pending.length}</div>
            <div className="stat-sub text-amber">Needs action today</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Payroll Due In <span className="stat-icon">💰</span></div>
            <div className="stat-value text-red">5 Days</div>
            <div className="stat-sub">April 6, 2026</div>
          </div>
        </div>

        {/* Bottom two col */}
        <div className="two-col">
          <div className="card">
            <div className="card-header">
              <h3>Pending Leave Approvals</h3>
              <span className="card-link" onClick={() => navigate('/requests')}>View all {stats.pending ?? pending.length} →</span>
            </div>
            {pending.length === 0 ? (
              <div className="empty"><div className="e-icon">✅</div><p>All requests actioned</p></div>
            ) : (
              pending.slice(0, 4).map(r => (
                <div className="leave-row" key={r.id}>
                  <div className="leave-avatar">{r.employee_name?.split(' ').map(n=>n[0]).join('').slice(0,2)}</div>
                  <div className="leave-info">
                    <div className="leave-name">{r.employee_name}</div>
                    <div className="leave-meta">{r.leave_type} Leave · {r.start_date} · {r.days} day{r.days>1?'s':''}</div>
                  </div>
                  <div className="leave-actions">
                    <button className="btn-approve" onClick={() => act(r.id, 'approved')}>Approve</button>
                    <button className="btn-reject"  onClick={() => act(r.id, 'rejected')}>Reject</button>
                  </div>
                </div>
              ))
            )}
          </div>

          <div style={{display:'flex',flexDirection:'column',gap:16}}>
            {/* Recruitment pipeline */}
            <div className="card">
              <div className="card-header"><h3>Recruitment Pipeline</h3></div>
              <div className="card-body">
                <div className="pipeline-item">
                  <div className="pipeline-header"><span className="pipeline-name">Sr. Product Designer</span><span className="pipeline-pct">85%</span></div>
                  <div className="progress-track"><div className="progress-fill" style={{width:'85%'}}/></div>
                  <div className="pipeline-sub">Final Interview · 3 candidates</div>
                </div>
                <div className="pipeline-item" style={{marginBottom:0}}>
                  <div className="pipeline-header"><span className="pipeline-name">Full Stack Engineer</span><span className="pipeline-pct">40%</span></div>
                  <div className="progress-track"><div className="progress-fill" style={{width:'40%'}}/></div>
                  <div className="pipeline-sub">Initial Screening</div>
                </div>
              </div>
            </div>

            {/* Quick actions */}
            <div className="card">
              <div className="card-body" style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:10}}>
                {[['➕','Add Employee'],['💰','Run Payroll'],['💼','Post Job'],['📊','Reports']].map(([icon,label])=>(
                  <button key={label} style={{padding:'10px 12px',borderRadius:8,border:'1px solid var(--border)',background:'var(--bg)',cursor:'pointer',fontSize:13,fontWeight:500,textAlign:'left',display:'flex',alignItems:'center',gap:8,fontFamily:'inherit'}}>
                    <span style={{fontSize:18}}>{icon}</span>{label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      {toast && <Toast msg={toast} onClose={() => setToast('')} />}
    </div>
  )
}

// ── Manager Dashboard ─────────────────────────────────────────────────────────
function ManagerView({ user }) {
  const [requests, setRequests] = useState([])
  const [stats, setStats]       = useState({})
  const [toast, setToast]       = useState('')
  const [acted, setActed]       = useState({})
  const navigate = useNavigate()

  useEffect(() => {
    api.getLeaveRequests(user).then(setRequests)
    api.getStats(user).then(setStats)
  }, [user])

  async function act(id, action) {
    await api.actionRequest(user, id, { action, comment: '' })
    setActed(p => ({ ...p, [id]: action }))
    setToast(`Leave request ${action}`)
    setTimeout(() => setToast(''), 3000)
    api.getLeaveRequests(user).then(setRequests)
  }

  const pending = requests.filter(r => r.status === 'pending' && !acted[r.id])
  const actionCount = pending.length + 1 + 1  // leave + expense + review

  return (
    <div>
      <div className="topbar">
        <span className="topbar-title">Dashboard</span>
        <div className="topbar-right">
          <div className="search-box">🔍 Search team...</div>
          <div className="notif-btn">🔔<span className="notif-badge">{actionCount}</span></div>
        </div>
      </div>

      <div className="page">
        {/* Greeting banner — matches your navy hero */}
        <div className="greeting-banner">
          <div>
            <h1>Good morning, Arjun 👋</h1>
            <p>Wednesday, April 1 — {actionCount} actions need your attention</p>
          </div>
          <div className="team-score">
            <div className="score-label">Team Score</div>
            <div className="score-value">94.2%</div>
            <div className="score-delta">↑ +2.1% this quarter</div>
          </div>
        </div>

        {/* Action Queue — your key design pattern */}
        <div className="card action-queue" style={{marginBottom:16}}>
          <div className="action-queue-title">Action Queue</div>
          {pending.slice(0,1).map(r => (
            <div key={r.id} className="action-item" onClick={() => navigate('/requests')}>
              <div className="action-icon amber">✅</div>
              <span className="action-text">Approve {pending.length} leave request{pending.length>1?'s':''}</span>
              <span className="action-chevron">›</span>
            </div>
          ))}
          <div className="action-item" onClick={() => setToast('Opening expense review...')}>
            <div className="action-icon amber">💰</div>
            <span className="action-text">Review 1 expense request (₹12,500)</span>
            <span className="action-chevron">›</span>
          </div>
          <div className="action-item" onClick={() => setToast('Opening recruitment portal...')}>
            <div className="action-icon blue">👤</div>
            <span className="action-text">Review 1 candidate for Full Stack role</span>
            <span className="action-chevron">›</span>
          </div>
          <div className="action-item" onClick={() => setToast('Opening performance reviews...')}>
            <div className="action-icon amber">📈</div>
            <span className="action-text">Complete 1 performance review</span>
            <span className="action-chevron">›</span>
          </div>
        </div>

        {/* Stats */}
        <div className="stats-row stats-3" style={{marginBottom:16}}>
          <div className="stat-card">
            <div className="stat-label">Team Size</div>
            <div className="stat-value">24</div>
            <div className="stat-sub">Engineering dept</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">On Leave Today</div>
            <div className="stat-value text-amber">2</div>
            <div className="stat-sub" style={{cursor:'pointer'}} onClick={() => navigate('/requests')}>View absent →</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Reviews Due</div>
            <div className="stat-value text-red">3</div>
            <div className="stat-sub text-red">Next 30 days</div>
          </div>
        </div>

        {/* Leave requests + hiring pipeline */}
        <div className="two-col">
          <div style={{display:'flex',flexDirection:'column',gap:16}}>
            {/* Leave requests */}
            <div className="card">
              <div className="card-header">
                <h3>Leave Requests</h3>
                <span className="card-link" onClick={() => navigate('/requests')}>View all →</span>
              </div>
              {pending.length === 0 ? (
                <div className="empty" style={{padding:'24px'}}><div className="e-icon">✅</div><p>All caught up</p></div>
              ) : (
                pending.slice(0,3).map(r => (
                  <div className="leave-row" key={r.id}>
                    <div className="leave-avatar">{r.employee_name?.split(' ').map(n=>n[0]).join('').slice(0,2)}</div>
                    <div className="leave-info">
                      <div className="leave-name">{r.employee_name}</div>
                      <div className="leave-meta">{r.leave_type} · {r.start_date} · {r.days}d</div>
                    </div>
                    <div className="leave-actions">
                      <button className="btn-approve" onClick={() => act(r.id, 'approved')}>Approve</button>
                      <button className="btn-reject"  onClick={() => act(r.id, 'rejected')}>Reject</button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Team risk signals */}
            <div className="card">
              <div className="card-header"><h3>⚠️ Team Risk Signals</h3></div>
              <div className="card-body" style={{display:'flex',flexDirection:'column',gap:10}}>
                <div className="risk-card red">
                  <span>⚠️</span>
                  <div><div className="risk-title text-red">2 employees overloaded</div><div className="risk-sub">Avg 55+ hrs/week last month</div></div>
                </div>
                <div className="risk-card yellow">
                  <span>⚠️</span>
                  <div><div className="risk-title text-amber">1 inactive for 3 days</div><div className="risk-sub">No activity tracked since Mar 29</div></div>
                </div>
              </div>
            </div>
          </div>

          <div style={{display:'flex',flexDirection:'column',gap:16}}>
            {/* Hiring pipeline */}
            <div className="card">
              <div className="card-header"><h3>Hiring Pipeline</h3></div>
              <div className="card-body">
                <div className="pipeline-item">
                  <div className="pipeline-header"><span className="pipeline-name">Sr. Product Designer</span><span className="pipeline-pct">85%</span></div>
                  <div className="progress-track"><div className="progress-fill" style={{width:'85%'}}/></div>
                  <div className="pipeline-sub">Final Interview · 3 candidates</div>
                </div>
                <div className="pipeline-item" style={{marginBottom:0}}>
                  <div className="pipeline-header"><span className="pipeline-name">Full Stack Engineer</span><span className="pipeline-pct">40%</span></div>
                  <div className="progress-track"><div className="progress-fill" style={{width:'40%'}}/></div>
                  <div className="pipeline-sub">Initial Screening</div>
                </div>
              </div>
            </div>

            {/* Upcoming reviews */}
            <div className="card">
              <div className="card-header"><h3>Upcoming Reviews</h3><span className="card-link">Schedule →</span></div>
              {[['EL','Elena Loft','Apr 24 · 5 days left',true],['MK','Marcus Kim','May 2 · In 14 days',false],['AS','Aisha Syed','May 10 · In 22 days',false]].map(([init,name,sub,urgent])=>(
                <div className="leave-row" key={name}>
                  <div className="leave-avatar">{init}</div>
                  <div className="leave-info">
                    <div className="leave-name">{name}</div>
                    <div className={`leave-meta ${urgent?'text-amber':''}`}>{sub}</div>
                  </div>
                  <button className="btn-primary" style={{padding:'6px 14px',fontSize:12}} onClick={() => setToast(`Starting review for ${name}`)}>Start</button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      {toast && <Toast msg={toast} onClose={() => setToast('')} />}
    </div>
  )
}

// ── Employee Dashboard ────────────────────────────────────────────────────────
function EmployeeView({ user }) {
  const [balances, setBalances] = useState([])
  const [requests, setRequests] = useState([])
  const [toast, setToast]       = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    api.getBalances(user).then(b => setBalances(b.filter(x => x.allocated > 0)))
    api.getLeaveRequests(user).then(setRequests)
  }, [user])

  const pending = requests.filter(r => r.status === 'pending')

  return (
    <div>
      <div className="topbar">
        <span className="topbar-title">Dashboard</span>
        <div className="topbar-right">
          <div className="search-box">🔍 Search...</div>
          <div className="notif-btn">🔔<span className="notif-badge">1</span></div>
        </div>
      </div>

      <div className="page">
        {/* Greeting + CTA — matches your Figma hero */}
        <div className="card" style={{padding:'20px 24px',marginBottom:16,display:'flex',alignItems:'center',justifyContent:'space-between'}}>
          <div>
            <h2 style={{fontSize:18,fontWeight:700}}>Hi, Danushree 👋</h2>
            <p style={{fontSize:13,color:'var(--muted)',marginTop:4}}>Wednesday, April 1, 2026</p>
            {pending.length > 0 && (
              <span className="badge pending" style={{marginTop:8,display:'inline-flex'}}>
                {pending.length} leave request pending
              </span>
            )}
          </div>
          <div style={{textAlign:'right'}}>
            <button className="btn-primary" onClick={() => navigate('/apply')}>Apply for Leave ›</button>
            <div style={{fontSize:11,color:'var(--muted)',marginTop:6}}>Next payroll in 5 days</div>
          </div>
        </div>

        {/* My Day strip — your design pattern */}
        <div className="my-day">
          <div className="my-day-label">MY DAY</div>
          <div className="my-day-items">
            <div className="my-day-item"><div className="my-day-dot" style={{background:'var(--red)'}}/>1 task due today</div>
            {pending.length > 0 && <div className="my-day-item"><div className="my-day-dot" style={{background:'var(--amber)'}}/>Leave request pending</div>}
            <div className="my-day-item"><div className="my-day-dot" style={{background:'var(--accent)'}}/>1 meeting at 3PM</div>
          </div>
        </div>

        {/* Leave balance cards */}
        <div className="stats-row" style={{gridTemplateColumns:`repeat(${balances.length},1fr)`,marginBottom:16}}>
          {balances.map(b => (
            <div className="stat-card" key={b.leave_type}>
              <div className="stat-label">{b.leave_type} Leave</div>
              <div className="stat-value text-accent">{b.remaining}</div>
              <div className="stat-sub">days remaining</div>
            </div>
          ))}
        </div>

        {/* Leave history + payslip */}
        <div className="two-col">
          <div className="card">
            <div className="card-header">
              <h3>Leave History</h3>
              <span className="card-link" onClick={() => navigate('/requests')}>View all →</span>
            </div>
            <table>
              <thead><tr><th>Type</th><th>Dates</th><th>Days</th><th>Status</th></tr></thead>
              <tbody>
                {requests.slice(0,4).map(r => (
                  <tr key={r.id}>
                    <td style={{fontWeight:500}}>{r.leave_type}</td>
                    <td className="font-mono" style={{fontSize:12,color:'var(--muted)'}}>{r.start_date}</td>
                    <td style={{color:'var(--muted)'}}>{r.days}d</td>
                    <td><span className={`badge ${r.status}`}>{r.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div style={{padding:'14px 20px',borderTop:'1px solid var(--border)'}}>
              <button className="btn-primary" style={{width:'100%',justifyContent:'center'}} onClick={() => navigate('/apply')}>
                + Apply for Leave
              </button>
            </div>
          </div>

          <div style={{display:'flex',flexDirection:'column',gap:16}}>
            {/* Payslip */}
            <div className="card">
              <div className="card-header"><h3>March 2026 Payslip</h3></div>
              <div className="card-body">
                <div style={{fontSize:28,fontWeight:700}}>₹45,200</div>
                <div style={{fontSize:12,color:'var(--muted)',marginTop:4}}>Net pay after deductions</div>
                <button className="btn-ghost" style={{width:'100%',marginTop:14,justifyContent:'center'}} onClick={() => setToast('Downloading payslip PDF...')}>
                  ↓ Download PDF
                </button>
              </div>
            </div>

            {/* My requests tracker */}
            <div className="card">
              <div className="card-header"><h3>My Requests</h3></div>
              {[['💻','Laptop request','pending'],['📅','Leave (Apr 8)','approved'],['📄','Document request','processing']].map(([icon,label,status])=>(
                <div key={label} style={{display:'flex',alignItems:'center',gap:12,padding:'11px 20px',borderBottom:'1px solid var(--border)'}}>
                  <span style={{fontSize:16}}>{icon}</span>
                  <span style={{flex:1,fontSize:13,fontWeight:500}}>{label}</span>
                  <span className={`badge ${status==='approved'?'approved':status==='processing'?'pending':'pending'}`}>{status}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Company announcements */}
        <div className="card" style={{marginTop:16}}>
          <div className="card-header"><h3>Company Announcements</h3></div>
          {[['Q2 Goals Town Hall','All-hands meeting at 3pm, Block your calendars','Apr 5'],['New WFH Policy Update','Revised 3-day office policy effective April','Mar 28'],['Payroll Date Change — April','April salary credited on Apr 6 instead of Apr 1','Mar 25']].map(([title,body,date])=>(
            <div className="announcement" key={title}>
              <div style={{display:'flex',justifyContent:'space-between',alignItems:'start'}}>
                <div className="ann-title">{title}</div>
                <div className="ann-date">{date}</div>
              </div>
              <div className="ann-body">{body}</div>
            </div>
          ))}
        </div>
      </div>
      {toast && <Toast msg={toast} onClose={() => setToast('')} />}
    </div>
  )
}

export default function LeaveDashboard() {
  const { user } = useUser()
  if (user.role === 'employee') return <EmployeeView user={user} />
  if (user.role === 'manager')  return <ManagerView  user={user} />
  return <HRView user={user} />
}
