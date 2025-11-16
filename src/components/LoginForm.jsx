import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function LoginForm({ onSuccess }){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = (e) =>{
    e.preventDefault()
    
    // Validation
    if(!email || !email.includes('@')){
      setError('Please enter a valid email address')
      return
    }
    if(!password || password.length < 6){
      setError('Password must be at least 6 characters')
      return
    }
    
    // Attempt login
    const result = login(email, password)
    
    if(result.success){
      setError('')
      if(onSuccess) onSuccess()
      else navigate('/')
    } else {
      setError(result.message)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700">Email</label>
        <input 
          type="email" 
          value={email} 
          onChange={e=>setEmail(e.target.value)} 
          className="mt-1 block w-full px-3 py-2 border rounded focus:ring-2 focus:ring-indigo-500 focus:border-transparent" 
          placeholder="your@email.com"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Password</label>
        <input 
          type="password" 
          value={password} 
          onChange={e=>setPassword(e.target.value)} 
          className="mt-1 block w-full px-3 py-2 border rounded focus:ring-2 focus:ring-indigo-500 focus:border-transparent" 
          placeholder="••••••••"
        />
      </div>
      {error && <p className="text-sm text-red-600">{error}</p>}
      <div className="flex justify-end">
        <button type="submit" className="px-6 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700">Login</button>
      </div>
    </form>
  )
}
