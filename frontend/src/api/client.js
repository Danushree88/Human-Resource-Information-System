const BASE = '/api'

function headers(user) {
  return {
    'Content-Type': 'application/json',
    'X-User-Id':   String(user.id),
    'X-User-Role':  user.role,
    'X-User-Name':  user.name,
  }
}

async function request(method, path, user, body) {
  const res = await fetch(`${BASE}${path}`, {
    method,
    headers: headers(user),
    body: body ? JSON.stringify(body) : undefined,
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.error || 'Request failed')
  return data
}

export const api = {
  getLeaveRequests:  (user)               => request('GET',  '/leave/requests',              user),
  createLeaveRequest:(user, body)          => request('POST', '/leave/requests',              user, body),
  actionRequest:     (user, id, body)      => request('PUT',  `/leave/requests/${id}/action`, user, body),
  getBalances:       (user, employeeId)    => request('GET',  `/leave/balances${employeeId ? `?employee_id=${employeeId}` : ''}`, user),
  getStats:          (user)               => request('GET',  '/leave/stats',                 user),
  getUsers:          (user)               => request('GET',  '/users',                        user),
}
