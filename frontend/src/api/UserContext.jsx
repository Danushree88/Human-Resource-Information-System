import { createContext, useContext, useState } from 'react'

const USERS = [
  { id: 3, name: 'Danushree R',  role: 'employee', department: 'Engineering', initials: 'DR' },
  { id: 2, name: 'Arjun Sharma', role: 'manager',  department: 'Engineering', initials: 'AS' },
  { id: 1, name: 'Riya Anand',   role: 'hr',       department: 'Human Resources', initials: 'RA' },
]

const UserContext = createContext(null)

export function UserProvider({ children }) {
  const [user, setUser] = useState(null)   // null = not logged in
  return (
    <UserContext.Provider value={{ user, setUser, USERS }}>
      {children}
    </UserContext.Provider>
  )
}

export const useUser = () => useContext(UserContext)
