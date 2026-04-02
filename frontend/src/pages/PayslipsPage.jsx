import { useState } from 'react'

const PAYSLIPS = [
  { month: 'March 2026', gross: '₹65,000', deductions: '₹12,300', net: '₹52,700', status: 'paid', date: 'Mar 31' },
  { month: 'February 2026', gross: '₹65,000', deductions: '₹12,300', net: '₹52,700', status: 'paid', date: 'Feb 28' },
  { month: 'January 2026', gross: '₹65,000', deductions: '₹12,300', net: '₹52,700', status: 'paid', date: 'Jan 31' },
  { month: 'December 2025', gross: '₹65,000', deductions: '₹12,300', net: '₹52,700', status: 'paid', date: 'Dec 31' },
]

const BREAKDOWN = [
  { label: 'Basic Salary', amount: '₹32,500', type: 'credit' },
  { label: 'HRA', amount: '₹13,000', type: 'credit' },
  { label: 'Special Allowance', amount: '₹11,500', type: 'credit' },
  { label: 'Performance Bonus', amount: '₹8,000', type: 'credit' },
  { label: 'PF Deduction', amount: '- ₹3,900', type: 'deduct' },
  { label: 'Professional Tax', amount: '- ₹200', type: 'deduct' },
  { label: 'TDS', amount: '- ₹6,200', type: 'deduct' },
  { label: 'Group Health Insurance', amount: '- ₹2,000', type: 'deduct' },
]

export default function PayslipsPage() {
  const [selected, setSelected] = useState(PAYSLIPS[0])
  const [toast, setToast] = useState('')

  function notify(msg) { setToast(msg); setTimeout(() => setToast(''), 2500) }

  return (
    <div>
      <div className="topbar">
        <span className="topbar-title">My Payslips</span>
        <div className="topbar-right">
          <button className="btn-ghost" onClick={() => notify('Downloading all payslips as ZIP...')}>↓ Download All</button>
        </div>
      </div>

      <div className="page">
        <div className="page-header">
          <h1>My Payslips</h1>
          <p>View and download your monthly salary statements</p>
        </div>

        <div className="two-col" style={{ gap: 20 }}>
          {/* Left: payslip list */}
          <div>
            <div className="card" style={{ marginBottom: 16 }}>
              <div className="card-header"><h3>Payslip History</h3></div>
              {PAYSLIPS.map(p => (
                <div key={p.month}
                  onClick={() => setSelected(p)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 14,
                    padding: '14px 20px', borderBottom: '1px solid var(--border)',
                    cursor: 'pointer', background: selected.month === p.month ? 'var(--accent-bg)' : 'white',
                    transition: 'background 0.12s',
                    borderLeft: selected.month === p.month ? '3px solid #3D52A0' : '3px solid transparent',
                  }}
                >
                  <div style={{
                    width: 40, height: 40, borderRadius: 8, background: '#EEF2FF',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, flexShrink: 0,
                  }}>💰</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: 13 }}>{p.month}</div>
                    <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2 }}>
                      Net: <strong style={{ color: '#16A34A' }}>{p.net}</strong> · Paid on {p.date}
                    </div>
                  </div>
                  <span style={{ fontSize: 11, fontWeight: 600, padding: '3px 10px', borderRadius: 99, background: '#F0FDF4', color: '#16A34A' }}>
                    Paid
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: selected payslip detail */}
          <div>
            <div className="card">
              <div className="card-header">
                <h3>{selected.month} — Statement</h3>
                <button className="btn-primary" style={{ fontSize: 12, padding: '6px 14px' }}
                  onClick={() => notify(`Downloading ${selected.month} payslip PDF...`)}>↓ Download PDF</button>
              </div>
              <div style={{ padding: '20px' }}>
                {/* Net summary */}
                <div style={{
                  background: 'var(--sidebar)', borderRadius: 10, padding: '20px 24px',
                  marginBottom: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                }}>
                  <div>
                    <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.55)', fontWeight: 500 }}>NET PAY</div>
                    <div style={{ fontSize: 32, fontWeight: 700, color: 'white', lineHeight: 1.2 }}>{selected.net}</div>
                    <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.45)', marginTop: 4 }}>Credited on {selected.date}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)' }}>Gross</div>
                    <div style={{ fontSize: 18, fontWeight: 700, color: 'white' }}>{selected.gross}</div>
                    <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', marginTop: 8 }}>Deductions</div>
                    <div style={{ fontSize: 18, fontWeight: 700, color: '#FCA5A5' }}>{selected.deductions}</div>
                  </div>
                </div>

                {/* Breakdown */}
                <div style={{ fontWeight: 600, fontSize: 13, marginBottom: 10, color: 'var(--text)' }}>Salary Breakdown</div>
                {BREAKDOWN.map(item => (
                  <div key={item.label} style={{
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                    padding: '9px 0', borderBottom: '1px solid var(--border)',
                  }}>
                    <span style={{ fontSize: 13, color: 'var(--text)' }}>{item.label}</span>
                    <span style={{
                      fontSize: 13, fontWeight: 600,
                      color: item.type === 'credit' ? '#16A34A' : '#DC2626',
                    }}>{item.amount}</span>
                  </div>
                ))}

                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 14, padding: '10px 0' }}>
                  <span style={{ fontWeight: 700, fontSize: 14 }}>Total Net Pay</span>
                  <span style={{ fontWeight: 700, fontSize: 14, color: '#16A34A' }}>{selected.net}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {toast && <div className="toast">✓ {toast}</div>}
    </div>
  )
}
