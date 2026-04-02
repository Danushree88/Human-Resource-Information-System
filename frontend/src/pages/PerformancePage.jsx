import { useState } from 'react'

const REPORTS = [
  { initials: 'DR', name: 'Danushree R',  role: 'Software Engineer', rating: 4.2, completion: 88, trend: 'up',   lastReview: 'Jan 2026', nextDue: 'Apr 24' },
  { initials: 'KP', name: 'Karan Patel',  role: 'SDE-2',            rating: 3.8, completion: 72, trend: 'stab', lastReview: 'Dec 2025', nextDue: 'May 2' },
  { initials: 'AK', name: 'Aisha Khan',   role: 'QA Engineer',      rating: 4.5, completion: 95, trend: 'up',   lastReview: 'Feb 2026', nextDue: 'May 10' },
  { initials: 'TP', name: 'Tanmay Pillai',role: 'DevOps Engineer',   rating: 3.5, completion: 65, trend: 'down', lastReview: 'Dec 2025', nextDue: 'Apr 30' },
]

const TREND_ICON = { up: '📈', stab: '➡️', down: '📉' }
const TREND_COLOR = { up: '#16A34A', stab: '#D97706', down: '#DC2626' }

function StarBar({ rating }) {
  const full = Math.floor(rating)
  const half = rating % 1 >= 0.5
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
      {[1,2,3,4,5].map(i => (
        <span key={i} style={{ fontSize: 14, color: i <= full ? '#F59E0B' : (i === full + 1 && half) ? '#F59E0B' : '#E5E7EB' }}>
          {i <= full ? '★' : (i === full + 1 && half) ? '½' : '☆'}
        </span>
      ))}
      <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--text)', marginLeft: 4 }}>{rating}</span>
    </div>
  )
}

export default function PerformancePage() {
  const [toast, setToast] = useState('')
  const [selected, setSelected] = useState(null)

  function notify(msg) { setToast(msg); setTimeout(() => setToast(''), 2500) }

  return (
    <div>
      <div className="topbar">
        <span className="topbar-title">Performance</span>
        <div className="topbar-right">
          <button className="btn-primary" onClick={() => notify('Starting new review cycle...')}>+ Start Review Cycle</button>
        </div>
      </div>

      <div className="page">
        <div className="page-header">
          <h1>Team Performance</h1>
          <p>Q1 2026 performance reviews and goal tracking</p>
        </div>

        <div className="stats-row stats-3" style={{ marginBottom: 20 }}>
          <div className="stat-card">
            <div className="stat-label">Avg Rating <span className="stat-icon">⭐</span></div>
            <div className="stat-value text-accent">4.0</div>
            <div className="stat-sub text-green">↑ +0.3 vs Q4 2025</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Reviews Due <span className="stat-icon">📋</span></div>
            <div className="stat-value text-red">3</div>
            <div className="stat-sub">Next 30 days</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Goals Complete <span className="stat-icon">🎯</span></div>
            <div className="stat-value text-green">79%</div>
            <div className="stat-sub">Q1 goal completion</div>
          </div>
        </div>

        <div className="card">
          <div className="card-header"><h3>Team Performance Overview</h3></div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Employee</th>
                  <th>Role</th>
                  <th>Rating</th>
                  <th>Goal Completion</th>
                  <th>Trend</th>
                  <th>Next Review</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {REPORTS.map(r => (
                  <tr key={r.name}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div style={{
                          width: 32, height: 32, borderRadius: '50%', background: '#EEF2FF',
                          color: '#3D52A0', fontSize: 11, fontWeight: 700,
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                        }}>{r.initials}</div>
                        <span style={{ fontWeight: 600, fontSize: 13 }}>{r.name}</span>
                      </div>
                    </td>
                    <td style={{ fontSize: 13, color: 'var(--muted)' }}>{r.role}</td>
                    <td><StarBar rating={r.rating} /></td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <div style={{ width: 80, height: 6, background: 'var(--border)', borderRadius: 3, overflow: 'hidden' }}>
                          <div style={{
                            width: `${r.completion}%`, height: '100%', borderRadius: 3,
                            background: r.completion >= 85 ? '#16A34A' : r.completion >= 70 ? '#D97706' : '#DC2626',
                          }} />
                        </div>
                        <span style={{ fontSize: 12, fontWeight: 600 }}>{r.completion}%</span>
                      </div>
                    </td>
                    <td style={{ fontSize: 18 }} title={r.trend}>{TREND_ICON[r.trend]}</td>
                    <td style={{ fontSize: 12, color: r.nextDue === 'Apr 24' ? '#DC2626' : 'var(--muted)', fontWeight: r.nextDue === 'Apr 24' ? 600 : 400 }}>
                      {r.nextDue}
                    </td>
                    <td>
                      <button className="btn-primary" style={{ fontSize: 11, padding: '5px 12px' }}
                        onClick={() => notify(`Opening review for ${r.name}`)}>Review</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {toast && <div className="toast">✓ {toast}</div>}
    </div>
  )
}
