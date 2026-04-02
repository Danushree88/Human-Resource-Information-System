import { useEffect, useState } from 'react'
import { useUser } from '../api/UserContext.jsx'
import { api } from '../api/client.js'

function Toast({ msg, onClose }) {
  return <div className="toast">✓ {msg} <button onClick={onClose} style={{marginLeft:8,opacity:.6,cursor:'pointer',background:'none',border:'none',color:'white'}}>✕</button></div>
}

function Modal({ req, onClose, onDone }) {
  const { user } = useUser()
  const [action, setAction]   = useState('approved')
  const [comment, setComment] = useState('')
  const [loading, setLoading] = useState(false)

  async function submit() {
    setLoading(true)
    await api.actionRequest(user, req.id, { action, comment })
    onDone(action)
  }

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <h3>Review Leave Request</h3>
        <div style={{background:'var(--bg)',borderRadius:8,padding:'12px 14px',marginBottom:16,fontSize:13}}>
          <div style={{display:'flex',justifyContent:'space-between',marginBottom:6}}>
            <strong>{req.employee_name}</strong>
            <span className={`badge ${req.status}`}>{req.status}</span>
          </div>
          <div style={{color:'var(--muted)',fontSize:12,fontFamily:'monospace'}}>{req.leave_type} · {req.start_date} → {req.end_date} · {req.days}d</div>
          <div style={{marginTop:8,fontSize:13}}><span style={{color:'var(--muted)'}}>Reason: </span>{req.reason}</div>
        </div>

        <div style={{display:'flex',gap:8,marginBottom:14}}>
          <button onClick={() => setAction('approved')}
            style={{flex:1,padding:'9px',borderRadius:8,border:`2px solid ${action==='approved'?'var(--green)':'var(--border)'}`,background:action==='approved'?'var(--green-bg)':'white',color:action==='approved'?'var(--green)':'var(--muted)',fontWeight:600,cursor:'pointer',fontFamily:'inherit'}}>
            ✓ Approve
          </button>
          <button onClick={() => setAction('rejected')}
            style={{flex:1,padding:'9px',borderRadius:8,border:`2px solid ${action==='rejected'?'var(--red)':'var(--border)'}`,background:action==='rejected'?'var(--red-bg)':'white',color:action==='rejected'?'var(--red)':'var(--muted)',fontWeight:600,cursor:'pointer',fontFamily:'inherit'}}>
            ✗ Reject
          </button>
        </div>

        <div className="form-group">
          <label>Comment (optional)</label>
          <textarea value={comment} onChange={e => setComment(e.target.value)}
            placeholder={action==='approved'?'e.g. Enjoy your time off!':'e.g. Please reschedule.'}
            style={{width:'100%',padding:'9px 12px',border:'1px solid var(--border)',borderRadius:8,fontSize:13,fontFamily:'inherit',minHeight:70,resize:'vertical',outline:'none'}}/>
        </div>

        <div style={{display:'flex',gap:10,justifyContent:'flex-end'}}>
          <button className="btn-ghost" onClick={onClose} disabled={loading}>Cancel</button>
          <button onClick={submit} disabled={loading}
            className={action==='approved'?'btn-approve':'btn-reject'}
            style={{padding:'9px 20px',fontSize:13,borderRadius:8}}>
            {loading ? 'Saving…' : `Confirm ${action==='approved'?'Approval':'Rejection'}`}
          </button>
        </div>
      </div>
    </div>
  )
}

export default function LeaveRequests() {
  const { user }  = useUser()
  const [requests, setRequests] = useState([])
  const [filter, setFilter]     = useState('all')
  const [active, setActive]     = useState(null)
  const [toast, setToast]       = useState('')
  const [loading, setLoading]   = useState(true)
  const isEmployee = user.role === 'employee'
  const canAction  = !isEmployee

  function load() {
    setLoading(true)
    api.getLeaveRequests(user).then(r => { setRequests(r); setLoading(false) })
  }
  useEffect(() => { load() }, [user])

  function handleDone(action) {
    setActive(null)
    setToast(`Request ${action} successfully`)
    setTimeout(() => setToast(''), 3000)
    load()
  }

  const filtered = filter === 'all' ? requests : requests.filter(r => r.status === filter)

  return (
    <div>
      <div className="topbar">
        <span className="topbar-title">{isEmployee ? 'My Leave' : 'Leave Requests'}</span>
        <div className="topbar-right">
          {isEmployee && (
            <a href="/apply" className="btn-primary" style={{textDecoration:'none',padding:'8px 16px',fontSize:13}}>+ New Request</a>
          )}
        </div>
      </div>

      <div className="page">
        {toast && <Toast msg={toast} onClose={() => setToast('')} />}

        <div className="card">
          <div className="card-header">
            <h3>{isEmployee ? 'My Leave History' : user.role === 'manager' ? 'Team Leave Requests' : 'All Leave Requests'}</h3>
            <div style={{display:'flex',gap:6}}>
              {['all','pending','approved','rejected'].map(f => (
                <button key={f} onClick={() => setFilter(f)}
                  style={{padding:'5px 12px',borderRadius:6,border:'1px solid var(--border)',background:filter===f?'var(--accent)':'var(--bg)',color:filter===f?'white':'var(--muted)',fontSize:12,fontWeight:500,cursor:'pointer',textTransform:'capitalize',fontFamily:'inherit'}}>
                  {f}
                </button>
              ))}
            </div>
          </div>

          {loading ? (
            <div className="loading">Loading...</div>
          ) : filtered.length === 0 ? (
            <div className="empty"><div className="e-icon">📋</div><p>No {filter} requests</p></div>
          ) : (
            <table>
              <thead>
                <tr>
                  {!isEmployee && <th>Employee</th>}
                  <th>Type</th><th>From</th><th>To</th><th>Days</th><th>Reason</th><th>Status</th>
                  {canAction && <th>Action</th>}
                </tr>
              </thead>
              <tbody>
                {filtered.map(r => (
                  <tr key={r.id}>
                    {!isEmployee && (
                      <td>
                        <div style={{display:'flex',alignItems:'center',gap:10}}>
                          <div className="leave-avatar" style={{width:28,height:28,fontSize:10}}>
                            {r.employee_name?.split(' ').map(n=>n[0]).join('').slice(0,2)}
                          </div>
                          <div>
                            <div style={{fontWeight:600,fontSize:13}}>{r.employee_name}</div>
                            <div style={{fontSize:11,color:'var(--muted)'}}>{r.department}</div>
                          </div>
                        </div>
                      </td>
                    )}
                    <td style={{fontWeight:500}}>{r.leave_type}</td>
                    <td className="font-mono" style={{fontSize:12,color:'var(--muted)'}}>{r.start_date}</td>
                    <td className="font-mono" style={{fontSize:12,color:'var(--muted)'}}>{r.end_date}</td>
                    <td style={{color:'var(--muted)'}}>{r.days}</td>
                    <td style={{maxWidth:180,fontSize:12,color:'var(--muted)'}}>{r.reason?.length>45?r.reason.slice(0,45)+'…':r.reason}</td>
                    <td>
                      <span className={`badge ${r.status}`}>{r.status}</span>
                      {r.reviewer_comment && <div style={{fontSize:11,color:'var(--muted)',marginTop:3}}>"{r.reviewer_comment}"</div>}
                    </td>
                    {canAction && (
                      <td>
                        {r.status === 'pending'
                          ? <div style={{display:'flex',gap:6}}>
                              <button className="btn-approve" style={{padding:'5px 12px',fontSize:12}} onClick={() => setActive(r)}>Approve</button>
                              <button className="btn-reject"  style={{padding:'5px 12px',fontSize:12}} onClick={() => { setActive(r) }}>Reject</button>
                            </div>
                          : <span style={{color:'var(--border)'}}>—</span>}
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {active && <Modal req={active} onClose={() => setActive(null)} onDone={handleDone} />}
    </div>
  )
}
