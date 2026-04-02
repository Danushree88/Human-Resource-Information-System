import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useUser } from '../api/UserContext.jsx'
import { api } from '../api/client.js'

const TYPES = [
  { value:'casual',  label:'Casual Leave',   desc:'Personal errands, events' },
  { value:'sick',    label:'Sick Leave',      desc:'Medical / illness'        },
  { value:'earned',  label:'Earned Leave',    desc:'Planned vacation'         },
  { value:'maternity',label:'Maternity Leave',desc:'Maternity / paternity'   },
]

function daysBetween(a, b) {
  if (!a || !b) return 0
  const ms = new Date(b) - new Date(a)
  return ms < 0 ? 0 : Math.floor(ms/86400000) + 1
}

export default function ApplyLeave() {
  const { user } = useUser()
  const navigate  = useNavigate()
  const [balances, setBalances] = useState([])
  const [form, setForm]         = useState({ leave_type:'casual', start_date:'', end_date:'', reason:'' })
  const [loading, setLoading]   = useState(false)
  const [error, setError]       = useState('')
  const [success, setSuccess]   = useState('')

  useEffect(() => {
    if (user.role !== 'employee') navigate('/dashboard')
    api.getBalances(user).then(setBalances)
  }, [user])

  function set(k, v) { setForm(f => ({ ...f, [k]: v })); setError('') }

  const selectedBal = balances.find(b => b.leave_type === form.leave_type)
  const days        = daysBetween(form.start_date, form.end_date)
  const overBalance = selectedBal && days > selectedBal.remaining

  async function submit(e) {
    e.preventDefault()
    if (!form.start_date || !form.end_date) { setError('Please select both dates'); return }
    if (!form.reason.trim()) { setError('Please provide a reason'); return }
    if (overBalance) { setError(`Only ${selectedBal.remaining} days remaining`); return }
    setLoading(true)
    try {
      await api.createLeaveRequest(user, form)
      setSuccess(`Request submitted for ${days} day(s). Awaiting approval.`)
      setTimeout(() => navigate('/requests'), 2000)
    } catch(e) { setError(e.message) }
    finally { setLoading(false) }
  }

  return (
    <div>
      <div className="topbar">
        <span className="topbar-title">Apply for Leave</span>
        <div className="topbar-right">
          <button className="btn-ghost" onClick={() => navigate('/requests')}>← Back</button>
        </div>
      </div>

      <div className="page">
        <div className="two-col" style={{gridTemplateColumns:'1fr 280px'}}>
          <div className="card">
            <div className="card-header"><h3>New Leave Request</h3></div>
            <div className="card-body">
              {error   && <div style={{background:'var(--red-bg)',border:'1px solid #fecaca',borderRadius:8,padding:'10px 14px',marginBottom:14,fontSize:13,color:'var(--red)'}}>⚠ {error}</div>}
              {success && <div style={{background:'var(--green-bg)',border:'1px solid #bbf7d0',borderRadius:8,padding:'10px 14px',marginBottom:14,fontSize:13,color:'var(--green)'}}>✓ {success}</div>}

              <form onSubmit={submit}>
                <div style={{marginBottom:16}}>
                  <label style={{display:'block',fontSize:12,fontWeight:600,marginBottom:8}}>Leave Type</label>
                  <div className="leave-type-grid">
                    {TYPES.map(t => {
                      const bal = balances.find(b => b.leave_type === t.value)
                      const sel = form.leave_type === t.value
                      return (
                        <div key={t.value} className={`leave-type-card ${sel?'selected':''}`} onClick={() => set('leave_type', t.value)}>
                          <div className="lt-name">{t.label}</div>
                          <div style={{fontSize:12,color:'var(--muted)',marginTop:2}}>{t.desc}</div>
                          {bal && <div className="lt-bal">{bal.remaining}/{bal.allocated} days left</div>}
                        </div>
                      )
                    })}
                  </div>
                </div>

                <div className="form-row" style={{marginBottom:16}}>
                  <div className="form-group">
                    <label>Start Date</label>
                    <input type="date" value={form.start_date} min={new Date().toISOString().split('T')[0]} onChange={e => set('start_date', e.target.value)} required/>
                  </div>
                  <div className="form-group">
                    <label>End Date</label>
                    <input type="date" value={form.end_date} min={form.start_date||new Date().toISOString().split('T')[0]} onChange={e => set('end_date', e.target.value)} required/>
                  </div>
                </div>

                {days > 0 && (
                  <div style={{background:overBalance?'var(--red-bg)':'var(--accent-bg)',border:`1px solid ${overBalance?'#fecaca':'#c7d2fe'}`,borderRadius:8,padding:'10px 14px',marginBottom:14,fontSize:13,color:overBalance?'var(--red)':'var(--accent)',fontWeight:500}}>
                    {overBalance ? `⚠ Requesting ${days} days — only ${selectedBal?.remaining} remaining` : `✓ ${days} day${days>1?'s':''} requested`}
                  </div>
                )}

                <div className="form-group" style={{marginBottom:20}}>
                  <label>Reason</label>
                  <textarea value={form.reason} onChange={e => set('reason', e.target.value)}
                    placeholder="Briefly describe the reason..."
                    style={{width:'100%',padding:'10px 12px',border:'1px solid var(--border)',borderRadius:8,fontSize:13,fontFamily:'inherit',minHeight:80,resize:'vertical',outline:'none'}} required/>
                </div>

                <div style={{display:'flex',gap:10}}>
                  <button type="submit" className="btn-primary" disabled={loading||overBalance}>
                    {loading?'Submitting…':'Submit Request'}
                  </button>
                  <button type="button" className="btn-ghost" onClick={() => navigate('/requests')}>Cancel</button>
                </div>
              </form>
            </div>
          </div>

          {/* Balance sidebar */}
          <div style={{display:'flex',flexDirection:'column',gap:16}}>
            <div className="card">
              <div className="card-header"><h3>Your Balance</h3></div>
              <div className="card-body" style={{padding:'8px 16px'}}>
                {balances.filter(b=>b.allocated>0).map(b => {
                  const rem = b.remaining
                  const pct = b.allocated>0?(b.used/b.allocated)*100:0
                  const col = rem<=2?'var(--red)':rem<=4?'var(--amber)':'var(--green)'
                  return (
                    <div key={b.leave_type} style={{padding:'12px 0',borderBottom:'1px solid var(--border)'}}>
                      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
                        <div>
                          <div style={{fontSize:13,fontWeight:600,textTransform:'capitalize'}}>{b.leave_type}</div>
                          <div style={{fontSize:11,color:'var(--muted)'}}>{b.used} used of {b.allocated}</div>
                        </div>
                        <div style={{fontSize:22,fontWeight:700,color:col,fontFamily:'monospace'}}>{rem}</div>
                      </div>
                      <div className="progress-track" style={{marginTop:8}}>
                        <div className="progress-fill" style={{width:`${pct}%`,background:col}}/>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="card">
              <div className="card-header"><h3>ℹ️ Note</h3></div>
              <div className="card-body" style={{fontSize:12,color:'var(--muted)',lineHeight:1.6}}>
                Requests are sent to your manager for approval. Balances update automatically once approved.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
