import React, { createContext, useContext, useEffect, useState } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }){
  const [user, setUser] = useState(null)

  useEffect(()=>{
    const raw = localStorage.getItem('rea_user')
    if(raw) setUser(JSON.parse(raw))
  }, [])

  const signup = (email, password, name, role = 'client') => {
    // Get existing users from localStorage
    const usersRaw = localStorage.getItem('rea_users')
    const users = usersRaw ? JSON.parse(usersRaw) : []
    
    // Check if email already exists
    const existingUser = users.find(u => u.email === email)
    if(existingUser){
      return { success: false, message: 'Email already registered' }
    }
    
    // Create new user
    const newUser = { email, password, name, role }
    users.push(newUser)
    localStorage.setItem('rea_users', JSON.stringify(users))
    
    // Auto login after signup
    const userSession = { email, name, role }
    setUser(userSession)
    localStorage.setItem('rea_user', JSON.stringify(userSession))
    
    return { success: true }
  }

  const login = (email, password) => {
    // Get existing users from localStorage
    const usersRaw = localStorage.getItem('rea_users')
    const users = usersRaw ? JSON.parse(usersRaw) : []
    
    // Find user with matching email and password
    const foundUser = users.find(u => u.email === email && u.password === password)
    
    if(!foundUser){
      return { success: false, message: 'Invalid email or password' }
    }
    
    // Set user session
    const userSession = { email: foundUser.email, name: foundUser.name, role: foundUser.role || 'client' }
    setUser(userSession)
    localStorage.setItem('rea_user', JSON.stringify(userSession))
    
    return { success: true }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('rea_user')
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, signup }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth(){
  return useContext(AuthContext)
}

export default AuthContext
