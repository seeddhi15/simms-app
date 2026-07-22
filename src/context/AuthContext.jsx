import React, { createContext, useContext, useEffect, useState } from 'react'

const AuthContext = createContext(null)

// NOTE: This is a MOCK auth system for front-end development only.
// It stores users in localStorage. Replace with real API calls
// (e.g. to your own backend + JWT, or a service like Supabase/Firebase)
// before shipping this to real users.

const USERS_KEY = 'simms_users'
const SESSION_KEY = 'simms_session'

function loadUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || []
  } catch {
    return []
  }
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const session = localStorage.getItem(SESSION_KEY)
    if (session) setUser(JSON.parse(session))
    setLoading(false)
  }, [])

  function login(identifier, password) {
    const users = loadUsers()
    const found = users.find(
      (u) => (u.email === identifier || u.username === identifier) && u.password === password
    )
    if (!found) return { ok: false, error: 'Invalid email/username or password.' }
    const session = { id: found.id, fullName: found.fullName, email: found.email, username: found.username, role: found.role, businessName: found.businessName }
    localStorage.setItem(SESSION_KEY, JSON.stringify(session))
    setUser(session)
    return { ok: true }
  }

  function signUp({ fullName, email, username, password, role, businessName }) {
    const users = loadUsers()
    if (users.some((u) => u.email === email)) {
      return { ok: false, error: 'An account with this email already exists.' }
    }
    if (users.some((u) => u.username === username)) {
      return { ok: false, error: 'That username is taken.' }
    }
    const newUser = {
      id: 'u_' + Date.now(),
      fullName,
      email,
      username,
      password, // NOTE: plaintext for demo only. A real backend must hash passwords.
      role,
      businessName: businessName || 'My Business',
    }
    users.push(newUser)
    saveUsers(users)
    const session = { id: newUser.id, fullName, email, username, role, businessName: newUser.businessName }
    localStorage.setItem(SESSION_KEY, JSON.stringify(session))
    setUser(session)
    return { ok: true }
  }

  function logout() {
    localStorage.removeItem(SESSION_KEY)
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, signUp, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
