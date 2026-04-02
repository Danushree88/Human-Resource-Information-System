import { useState } from 'react'

const PAYROLL_DATA = [
  { initials: 'AR', name: 'Arjun Sharma',   dept: 'Engineering', gross: '₹1,20,000', deductions: '₹22,400', net: '₹97,600', status: 'processed' },
  { initials: 'DR', name: 'Danushree R',    dept: 'Engineering', gross: '₹65,000',  deductions: '₹12,100', net: '₹52,900', status: 'processed' },
  { initials: 'KP', name: 'Karan Patel',    dept: 'Engineering', gross: '₹80,000',  deductions: '₹14,900', net: '₹65,100', status: 'pending' },
  { initials: 'EL', name: 'Elena Loft',     dept: 'Product',     gross: '₹90,000',  deductions: '₹16,800', net: '₹73,200', status: 'pending' },
  { initials: 'RJ', name: 'Rohan Joshi',    dept: 'Finance',     gross: '₹70,000',  deductions: '₹13,100', net: '₹56,900', status: 'processed' },
  { initials: 'SN', name: 'Sneha Nair',     dept: 'HR',          gross: '₹55,000',  deductions: '₹10,200', net: '₹44,800', status: 'hold' },
]

const STATUS_STYLE = {
  processed: { bg: '#F0FDF4', color: '#16A34A', label: 'Processed' },
  pending:   { bg: '#FFFBEB', color: '#D97706', label: 'Pending' },
  hold:      { bg: '#FEF2F2', color: '#DC2626', label: 'On Hold' },
}

export default function PayrollPage() {
  const [toast, setToast] = useState('')
  const [month] = useState('March 2026')

  function notify(msg) { setToast(msg); setTimeout(() => setToast(''), 2500) }

  return (
    <div>
      <div className="topbar">
        <span className="topbar-title">Payroll</span>
        <div className="topbar-right">
          <button className="btn-primary" onClick={() => notify('Running payroll for April 2026...')}>▶ Run April Payroll</button>
        </div>
      </div>

      <div className="page">
        <div className="page-header">
          <h1>Payroll — {month}</h1>
          <p>Review, approve and disburse salary payments</p>
        </div>

        <div className="stats-row stats-4" style={{ marginBottom: 20 }}>
          <div className="stat-card">
            <div className="stat-label">Total Payroll <span className="stat-icon">💰</span></div>
            <div className="stat-value">₹4.8L</div>
            <div className="stat-sub">March total disbursed</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Processed <span className="stat-icon">✅</span></div>
            <div className="stat-value text-green">3</div>
            <div className="stat-sub">Out of 6</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Pending <span className="stat-icon">⏳</span></div>
            <div className="stat-value text-amber">2</div>
            <div className="stat-sub">Needs processing</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Next Due <span className="stat-icon">📅</span></div>
            <div className="stat-value text-red">5 Days</div>
            <div className="stat-sub">April 6, 2026</div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h3>Employee Payroll — {month}</h3>
            <div style={{ display: 'flex', gap: 8 }}>
              <button className="btn-ghost" style={{ fontSize: 12, padding: '6px 14px' }} onClick={() => notify('Exporting payroll report...')}>↓ Export</button>
              <button className="btn-primary" style={{ fontSize: 12, padding: '6px 14px' }} onClick={() => notify('Processing all pending entries...')}>Process All Pending</button>
            </div>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Employee</th>
                  <th>Department</th>
                  <th>Gross</th>
                  <th>Deductions</th>
                  <th>Net Pay</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {PAYROLL_DATA.map(e => {
                  const s = STATUS_STYLE[e.status]
                  return (
                    <tr key={e.name}>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                          <div style={{
                            width: 32, height: 32, borderRadius: '50%', background: '#E8EAF6',
                            color: '#3D52A0', fontSize: 11, fontWeight: 700,
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                          }}>{e.initials}</div>
                          <span style={{ fontWeight: 600, fontSize: 13 }}>{e.name}</span>
                        </div>
                      </td>
                      <td style={{ color: 'var(--muted)', fontSize: 13 }}>{e.dept}</td>
                      <td style={{ fontWeight: 600, fontSize: 13 }}>{e.gross}</td>
                      <td style={{ color: 'var(--red)', fontSize: 13 }}>- {e.deductions}</td>
                      <td style={{ fontWeight: 700, color: '#16A34A', fontSize: 13 }}>{e.net}</td>
                      <td>
                        <span style={{ fontSize: 11, fontWeight: 600, padding: '3px 10px', borderRadius: 99, background: s.bg, color: s.color }}>
                          {s.label}
                        </span>
                      </td>
                      <td>
                        <div style={{ display: 'flex', gap: 6 }}>
                          {e.status !== 'processed' && (
                            <button className="btn-approve" style={{ fontSize: 11, padding: '4px 10px' }}
                              onClick={() => notify(`Processing ${e.name}'s salary`)}>Process</button>
                          )}
                          <button className="btn-ghost" style={{ fontSize: 11, padding: '4px 10px' }}
                            onClick={() => notify(`Downloading ${e.name}'s payslip`)}>↓ Slip</button>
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
      {toast && <div className="toast">✓ {toast}</div>}
    </div>
  )
}
