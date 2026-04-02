import { useUser } from '../api/UserContext.jsx'

export default function RoleSwitcher() {
  const { user, setUser, USERS } = useUser()

  return (
    <div className="role-switcher">
      <p>Switch persona</p>
      <div className="role-switcher-btns">
        {USERS.map(u => (
          <button
            key={u.id}
            className={`role-btn${user.id === u.id ? ' active' : ''}`}
            onClick={() => setUser(u)}
          >
            {u.role === 'employee' ? 'Employee' : u.role === 'manager' ? 'Manager' : 'HR'}
          </button>
        ))}
      </div>
    </div>
  )
}
