import { useState } from 'react'

const MEMBERS = [
  { initials: 'DR', name: 'Danushree R',  role: 'Software Engineer', status: 'active',    tasks: 5,  tasksCompleted: 12, onLeave: false },
  { initials: 'KP', name: 'Karan Patel',  role: 'SDE-2',            status: 'active',    tasks: 3,  tasksCompleted: 9,  onLeave: false },
  { initials: 'AK', name: 'Aisha Khan',   role: 'QA Engineer',      status: 'on-leave',  tasks: 0,  tasksCompleted: 7,  onLeave: true },
  { initials: 'TP', name: 'Tanmay Pillai',role: 'DevOps Engineer',   status: 'active',    tasks: 4,  tasksCompleted: 15, onLeave: false },
  { initials: 'EL', name: 'Elena Loft',   role: 'Sr. Designer',     status: 'active',    tasks: 2,  tasksCompleted: 11, onLeave: false },
  { initials: 'MK', name: 'Marcus Kim',   role: 'Product Manager',  status: 'active',    tasks: 6,  tasksCompleted: 8,  onLeave: false },
]

const SPRINTS = [
  { title: 'Implement OAuth2 refresh token flow', assignee: 'DR', priority: 'high', due: 'Apr 5', status: 'in-progress' },
  { title: 'Fix flaky tests in payment service', assignee: 'AK', priority: 'medium', due: 'Apr 6', status: 'blocked' },
  { title: 'Deploy v2.5 infrastructure changes', assignee: 'TP', priority: 'high', due: 'Apr 4', status: 'in-progress' },
  { title: 'Design Q2 onboarding flow screens', assignee: 'EL', priority: 'medium', due: 'Apr 10', status: 'review' },
  { title: 'Write API specs for mobile team', assignee: 'KP', priority: 'low', due: 'Apr 12', status: 'todo' },
  { title: 'Q2 roadmap presentation for leadership', assignee: 'MK', priority: 'high', due: 'Apr 7', status: 'in-progress' },
]

const STATUS_META = {
  'in-progress': { label: 'In Progress', bg: '#EEF2FF', color: '#3D52A0' },
  'blocked':     { label: 'Blocked',     bg: '#FEF2F2', color: '#DC2626' },
  'review':      { label: 'Review',      bg: '#FFFBEB', color: '#D97706' },
  'todo':        { label: 'To Do',       bg: 'var(--bg)', color: 'var(--muted)' },
  'done':        { label: 'Done',        bg: '#F0FDF4', color: '#16A34A' },
}

const PRIORITY_META = {
  high:   { color: '#DC2626', label: '🔴 High' },
  medium: { color: '#D97706', label: '🟡 Medium' },
  low:    { color: '#16A34A', label: '🟢 Low' },
}

export default function TeamPage() {
  const [toast, setToast] = useState('')
  const [view, setView] = useState('team')

  function notify(msg) {
    setToast(msg)
    setTimeout(() => setToast(''), 2500)
  }

  const onToday = MEMBERS.filter(m => m.onLeave)
  const activeCnt = MEMBERS.filter(m => !m.onLeave).length
  const totalPending = MEMBERS.reduce((a, m) => a + m.tasks, 0)

  return (
    <div>
      <div className="topbar">
        <span className="topbar-title">My Team</span>
        <div className="topbar-right">
          <div className="search-box">🔍 Search team...</div>
          <button className="btn-primary" onClick={() => notify('Schedule team meeting...')}>📅 Schedule Meeting</button>
        </div>
      </div>

      <div className="page">
        <div className="page-header">
          <h1>My Team — Engineering</h1>
          <p>{MEMBERS.length} members · {activeCnt} active today</p>
        </div>

        {/* Stats */}
        <div className="stats-row stats-3" style={{ marginBottom: 20 }}>
          <div className="stat-card">
            <div className="stat-label">Active Today <span className="stat-icon">✅</span></div>
            <div className="stat-value text-green">{activeCnt}</div>
            <div className="stat-sub">{onToday.length} on leave</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Sprint Tasks Open <span className="stat-icon">📋</span></div>
            <div className="stat-value text-accent">{totalPending}</div>
            <div className="stat-sub">Across team</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Team Velocity <span className="stat-icon">🚀</span></div>
            <div className="stat-value text-green">94.2%</div>
            <div className="stat-sub text-green">↑ +2.1% this quarter</div>
          </div>
        </div>

        {/* View toggle */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
          {[['team', '👥 Team Members'], ['sprint', '📋 Sprint Board']].map(([k, label]) => (
            <button key={k} onClick={() => setView(k)} style={{
              padding: '8px 18px', borderRadius: 8, fontSize: 13, fontWeight: 600,
              border: view === k ? '1.5px solid #3D52A0' : '1px solid var(--border)',
              background: view === k ? '#EEF2FF' : 'white',
              color: view === k ? '#3D52A0' : 'var(--muted)',
              cursor: 'pointer', fontFamily: 'inherit',
            }}>{label}</button>
          ))}
        </div>

        {/* TEAM VIEW */}
        {view === 'team' && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            {MEMBERS.map(m => (
              <div key={m.name} className="card" style={{ padding: '18px 20px', display: 'flex', alignItems: 'flex-start', gap: 14 }}>
                <div style={{ position: 'relative' }}>
                  <div style={{
                    width: 42, height: 42, borderRadius: '50%', background: m.onLeave ? '#F3F4F6' : '#EEF2FF',
                    color: m.onLeave ? '#9CA3AF' : '#3D52A0', fontSize: 13, fontWeight: 700,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>{m.initials}</div>
                  <div style={{
                    position: 'absolute', bottom: 0, right: 0, width: 10, height: 10, borderRadius: '50%',
                    background: m.onLeave ? '#D97706' : '#16A34A', border: '2px solid white',
                  }} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: 14 }}>{m.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 1 }}>{m.role}</div>
                  {m.onLeave && (
                    <span style={{ fontSize: 11, fontWeight: 600, padding: '2px 8px', borderRadius: 99, background: '#FFFBEB', color: '#D97706', marginTop: 6, display: 'inline-block' }}>
                      On Leave Today
                    </span>
                  )}
                  <div style={{ display: 'flex', gap: 16, marginTop: 8 }}>
                    <div style={{ fontSize: 12 }}>
                      <span style={{ fontWeight: 700, color: '#DC2626' }}>{m.tasks}</span>
                      <span style={{ color: 'var(--muted)' }}> open</span>
                    </div>
                    <div style={{ fontSize: 12 }}>
                      <span style={{ fontWeight: 700, color: '#16A34A' }}>{m.tasksCompleted}</span>
                      <span style={{ color: 'var(--muted)' }}> completed</span>
                    </div>
                  </div>
                </div>
                <button className="btn-ghost" style={{ fontSize: 11, padding: '5px 10px' }}
                  onClick={() => notify(`Messaging ${m.name}...`)}>Message</button>
              </div>
            ))}
          </div>
        )}

        {/* SPRINT BOARD */}
        {view === 'sprint' && (
          <div className="card">
            <div className="card-header">
              <h3>Sprint Tasks — Week of Apr 1</h3>
              <button className="btn-primary" style={{ padding: '6px 14px', fontSize: 12 }}
                onClick={() => notify('Adding new task...')}>+ Add Task</button>
            </div>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Task</th>
                    <th>Assignee</th>
                    <th>Priority</th>
                    <th>Due</th>
                    <th>Status</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {SPRINTS.map(t => {
                    const sm = STATUS_META[t.status]
                    const pm = PRIORITY_META[t.priority]
                    const member = MEMBERS.find(m => m.initials === t.assignee)
                    return (
                      <tr key={t.title}>
                        <td style={{ fontWeight: 500, maxWidth: 280 }}>{t.title}</td>
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                            <div style={{
                              width: 26, height: 26, borderRadius: '50%', background: '#EEF2FF',
                              color: '#3D52A0', fontSize: 10, fontWeight: 700,
                              display: 'flex', alignItems: 'center', justifyContent: 'center',
                            }}>{t.assignee}</div>
                            <span style={{ fontSize: 12 }}>{member?.name.split(' ')[0]}</span>
                          </div>
                        </td>
                        <td style={{ fontSize: 12, fontWeight: 600, color: pm.color }}>{pm.label}</td>
                        <td style={{ fontSize: 12, color: 'var(--muted)' }}>{t.due}</td>
                        <td>
                          <span style={{ fontSize: 11, fontWeight: 600, padding: '3px 10px', borderRadius: 99, background: sm.bg, color: sm.color }}>
                            {sm.label}
                          </span>
                        </td>
                        <td>
                          <button className="btn-ghost" style={{ padding: '4px 10px', fontSize: 11 }}
                            onClick={() => notify(`Opening task: ${t.title}`)}>View</button>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {toast && <div className="toast">✓ {toast}</div>}
    </div>
  )
}
