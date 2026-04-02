import { useState } from 'react'

const SOLO_COMPLETED = [
  { id: 1, title: 'Submit Q1 expense report', category: 'Finance', completedOn: 'Mar 28', tag: 'Done' },
  { id: 2, title: 'Update API documentation for auth module', category: 'Engineering', completedOn: 'Mar 25', tag: 'Done' },
  { id: 3, title: 'Code review — payment gateway PR', category: 'Engineering', completedOn: 'Mar 22', tag: 'Done' },
  { id: 4, title: 'Complete mandatory POSH training', category: 'Compliance', completedOn: 'Mar 18', tag: 'Done' },
]

const TEAM_COMPLETED = [
  { id: 1, title: 'Migrate staging DB to PostgreSQL 16', category: 'Engineering', completedOn: 'Mar 30', team: ['DR', 'KP', 'AS'], tag: 'Team' },
  { id: 2, title: 'Q1 retrospective & sprint planning', category: 'Agile', completedOn: 'Mar 29', team: ['DR', 'AS', 'MK', 'EL'], tag: 'Team' },
  { id: 3, title: 'Deploy v2.4 to production', category: 'Engineering', completedOn: 'Mar 21', team: ['DR', 'KP'], tag: 'Team' },
]

const PENDING = [
  { id: 1, title: 'Complete Q2 goal-setting form', due: 'Apr 5', priority: 'high', category: 'HR', progress: 0 },
  { id: 2, title: 'Review pull request: #1128 rate-limiter fix', due: 'Apr 4', priority: 'high', category: 'Engineering', progress: 0 },
  { id: 3, title: 'Prepare onboarding doc for new hire', due: 'Apr 10', priority: 'medium', category: 'Team', progress: 40 },
  { id: 4, title: 'Update personal emergency contact info', due: 'Apr 15', priority: 'low', category: 'HR', progress: 0 },
  { id: 5, title: 'Submit laptop renewal form', due: 'Apr 20', priority: 'low', category: 'IT', progress: 0 },
]

const PRIORITY_COLOR = {
  high: { label: 'High', bg: '#FEF2F2', color: '#DC2626', dot: '#DC2626' },
  medium: { label: 'Medium', bg: '#FFFBEB', color: '#D97706', dot: '#D97706' },
  low: { label: 'Low', bg: '#F0FDF4', color: '#16A34A', dot: '#16A34A' },
}

function AvatarRow({ initials }) {
  return (
    <div style={{ display: 'flex', gap: 4 }}>
      {initials.map(i => (
        <div key={i} style={{
          width: 26, height: 26, borderRadius: '50%', background: '#EEF2FF',
          color: '#3D52A0', fontSize: 10, fontWeight: 700,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          border: '2px solid white', marginLeft: -4
        }}>{i}</div>
      ))}
    </div>
  )
}

export default function EmployeeTasks() {
  const [tab, setTab] = useState('pending')
  const [completedTab, setCompletedTab] = useState('solo')
  const [checked, setChecked] = useState({})

  const toggleDone = (id) => setChecked(p => ({ ...p, [id]: !p[id] }))

  const completedCount = SOLO_COMPLETED.length + TEAM_COMPLETED.length
  const pendingActive = PENDING.filter(t => !checked[t.id])

  return (
    <div>
      {/* Topbar */}
      <div className="topbar">
        <span className="topbar-title">My Tasks</span>
        <div className="topbar-right">
          <div className="search-box">🔍 Search tasks...</div>
          <div className="notif-btn">🔔<span className="notif-badge">{pendingActive.length}</span></div>
        </div>
      </div>

      <div className="page">
        {/* Header */}
        <div className="page-header">
          <h1>My Tasks</h1>
          <p>Track your individual and team deliverables</p>
        </div>

        {/* Summary stats */}
        <div className="stats-row stats-3" style={{ marginBottom: 20 }}>
          <div className="stat-card" style={{ borderLeft: '3px solid #DC2626' }}>
            <div className="stat-label">Pending Tasks <span className="stat-icon">⏳</span></div>
            <div className="stat-value text-red">{pendingActive.length}</div>
            <div className="stat-sub">
              {PENDING.filter(t => t.priority === 'high' && !checked[t.id]).length} high priority
            </div>
          </div>
          <div className="stat-card" style={{ borderLeft: '3px solid #16A34A' }}>
            <div className="stat-label">Completed (Solo) <span className="stat-icon">✅</span></div>
            <div className="stat-value text-green">{SOLO_COMPLETED.length}</div>
            <div className="stat-sub">This month</div>
          </div>
          <div className="stat-card" style={{ borderLeft: '3px solid #3D52A0' }}>
            <div className="stat-label">Completed (Team) <span className="stat-icon">🤝</span></div>
            <div className="stat-value text-accent">{TEAM_COMPLETED.length}</div>
            <div className="stat-sub">Collaborative deliverables</div>
          </div>
        </div>

        {/* Tab switcher */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
          {[
            { key: 'pending', label: `⏳ Pending (${pendingActive.length})` },
            { key: 'completed', label: `✅ Completed (${completedCount})` },
          ].map(t => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              style={{
                padding: '8px 18px', borderRadius: 8,
                border: tab === t.key ? '1.5px solid #3D52A0' : '1px solid var(--border)',
                background: tab === t.key ? '#EEF2FF' : 'white',
                color: tab === t.key ? '#3D52A0' : 'var(--muted)',
                fontWeight: 600, fontSize: 13, cursor: 'pointer', fontFamily: 'inherit',
                transition: 'all 0.15s',
              }}
            >{t.label}</button>
          ))}
        </div>

        {/* PENDING TAB */}
        {tab === 'pending' && (
          <div className="card">
            <div className="card-header">
              <h3>Pending Tasks</h3>
              <span style={{ fontSize: 12, color: 'var(--muted)' }}>{pendingActive.length} remaining</span>
            </div>
            {pendingActive.length === 0 ? (
              <div className="empty">
                <div className="e-icon">🎉</div>
                <p>All tasks complete! Great work.</p>
              </div>
            ) : (
              pendingActive.map(task => {
                const p = PRIORITY_COLOR[task.priority]
                return (
                  <div key={task.id} style={{
                    display: 'flex', alignItems: 'flex-start', gap: 14,
                    padding: '16px 20px', borderBottom: '1px solid var(--border)',
                    transition: 'background 0.12s',
                  }}
                    onMouseEnter={e => e.currentTarget.style.background = 'var(--bg)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'white'}
                  >
                    {/* Checkbox */}
                    <input
                      type="checkbox"
                      checked={!!checked[task.id]}
                      onChange={() => toggleDone(task.id)}
                      style={{ marginTop: 2, width: 16, height: 16, accentColor: '#3D52A0', cursor: 'pointer', flexShrink: 0 }}
                    />
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                        <span style={{ fontSize: 14, fontWeight: 500, color: 'var(--text)' }}>{task.title}</span>
                        <span style={{ fontSize: 11, fontWeight: 600, padding: '2px 9px', borderRadius: 99, background: p.bg, color: p.color }}>
                          {p.label}
                        </span>
                        <span style={{ fontSize: 11, padding: '2px 8px', borderRadius: 99, background: 'var(--bg)', color: 'var(--muted)', fontWeight: 500 }}>
                          {task.category}
                        </span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginTop: 6 }}>
                        <span style={{ fontSize: 12, color: task.priority === 'high' ? '#DC2626' : 'var(--muted)', fontWeight: task.priority === 'high' ? 600 : 400 }}>
                          📅 Due {task.due}
                        </span>
                        {task.progress > 0 && (
                          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                            <div style={{ width: 80, height: 5, background: 'var(--border)', borderRadius: 3, overflow: 'hidden' }}>
                              <div style={{ width: `${task.progress}%`, height: '100%', background: '#3D52A0', borderRadius: 3 }} />
                            </div>
                            <span style={{ fontSize: 11, color: '#3D52A0', fontWeight: 600 }}>{task.progress}%</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )
              })
            )}
          </div>
        )}

        {/* COMPLETED TAB */}
        {tab === 'completed' && (
          <div>
            {/* Sub-tabs: solo vs team */}
            <div style={{ display: 'flex', gap: 6, marginBottom: 14 }}>
              {[['solo', '👤 Solo', SOLO_COMPLETED.length], ['team', '🤝 Team', TEAM_COMPLETED.length]].map(([k, label, cnt]) => (
                <button
                  key={k}
                  onClick={() => setCompletedTab(k)}
                  style={{
                    padding: '6px 14px', borderRadius: 6, fontSize: 12, fontWeight: 600,
                    border: completedTab === k ? '1.5px solid #16A34A' : '1px solid var(--border)',
                    background: completedTab === k ? '#F0FDF4' : 'white',
                    color: completedTab === k ? '#16A34A' : 'var(--muted)',
                    cursor: 'pointer', fontFamily: 'inherit',
                  }}
                >{label} ({cnt})</button>
              ))}
            </div>

            <div className="card">
              {completedTab === 'solo' && (
                <>
                  <div className="card-header"><h3>Solo Completed Tasks</h3></div>
                  {SOLO_COMPLETED.map(task => (
                    <div key={task.id} style={{
                      display: 'flex', alignItems: 'center', gap: 14,
                      padding: '14px 20px', borderBottom: '1px solid var(--border)',
                    }}>
                      <div style={{
                        width: 28, height: 28, borderRadius: '50%',
                        background: '#F0FDF4', color: '#16A34A',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: 14, flexShrink: 0,
                      }}>✓</div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 14, fontWeight: 500, color: 'var(--text)', textDecoration: 'line-through', opacity: 0.7 }}>
                          {task.title}
                        </div>
                        <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 3 }}>
                          {task.category} · Completed {task.completedOn}
                        </div>
                      </div>
                      <span className="badge approved">Done</span>
                    </div>
                  ))}
                </>
              )}

              {completedTab === 'team' && (
                <>
                  <div className="card-header"><h3>Team Completed Tasks</h3></div>
                  {TEAM_COMPLETED.map(task => (
                    <div key={task.id} style={{
                      display: 'flex', alignItems: 'center', gap: 14,
                      padding: '14px 20px', borderBottom: '1px solid var(--border)',
                    }}>
                      <div style={{
                        width: 28, height: 28, borderRadius: '50%',
                        background: '#EEF2FF', color: '#3D52A0',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: 14, flexShrink: 0,
                      }}>🤝</div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 14, fontWeight: 500, color: 'var(--text)', textDecoration: 'line-through', opacity: 0.7 }}>
                          {task.title}
                        </div>
                        <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 3 }}>
                          {task.category} · Completed {task.completedOn}
                        </div>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <AvatarRow initials={task.team} />
                        <span className="badge" style={{ background: '#EEF2FF', color: '#3D52A0' }}>Team</span>
                      </div>
                    </div>
                  ))}
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
