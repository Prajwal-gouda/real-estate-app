import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import LoginForm from '../components/LoginForm'
import { useAuth } from '../context/AuthContext'

export default function Login(){
  const [isSignup, setIsSignup] = useState(false)

  return (
    <div className="max-w-md mx-auto">
      <div className="bg-white p-8 rounded-lg shadow-md">
        <div className="flex border-b mb-6">
          <button 
            onClick={() => setIsSignup(false)}
            className={`flex-1 py-2 text-center font-semibold ${!isSignup ? 'border-b-2 border-indigo-600 text-indigo-600' : 'text-gray-500'}`}
          >
            Login
          </button>
          <button 
            onClick={() => setIsSignup(true)}
            className={`flex-1 py-2 text-center font-semibold ${isSignup ? 'border-b-2 border-indigo-600 text-indigo-600' : 'text-gray-500'}`}
          >
            Sign Up
          </button>
        </div>
        
        {isSignup ? <SignupForm /> : <LoginForm />}
      </div>
    </div>
  )
}

function SignupForm(){
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [role, setRole] = useState('client')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const { signup } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Validation
    if(!name || name.trim().length < 2){
      setError('Name must be at least 2 characters')
      return
    }
    if(!email || !email.includes('@')){
      setError('Please enter a valid email address')
      return
    }
    if(!password || password.length < 6){
      setError('Password must be at least 6 characters')
      return
    }
    if(password !== confirmPassword){
      setError('Passwords do not match')
      return
    }
    
    // Attempt signup
    const result = signup(email, password, name, role)
    
    if(result.success){
      setError('')
      setSuccess(true)
      setTimeout(() => navigate('/'), 1500)
    } else {
      setError(result.message)
    }
  }

  if(success){
    return (
      <div className="text-center py-4">
        <p className="text-green-600 font-semibold">Account created successfully! Redirecting...</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700">Full Name</label>
        <input 
          type="text" 
          value={name} 
          onChange={e=>setName(e.target.value)} 
          className="mt-1 block w-full px-3 py-2 border rounded focus:ring-2 focus:ring-indigo-500 focus:border-transparent" 
          placeholder="John Doe"
        />
      </div>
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
      <div>
        <label className="block text-sm font-medium text-gray-700">Confirm Password</label>
        <input 
          type="password" 
          value={confirmPassword} 
          onChange={e=>setConfirmPassword(e.target.value)} 
          className="mt-1 block w-full px-3 py-2 border rounded focus:ring-2 focus:ring-indigo-500 focus:border-transparent" 
          placeholder="••••••••"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Account Type</label>
        <select 
          value={role} 
          onChange={e=>setRole(e.target.value)} 
          className="mt-1 block w-full px-3 py-2 border rounded focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
        >
          <option value="client">Client (Browse & Save Properties)</option>
          <option value="admin">Admin (Post & Manage Listings)</option>
        </select>
      </div>
      {error && <p className="text-sm text-red-600">{error}</p>}
      <div className="flex justify-end">
        <button type="submit" className="px-6 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700">Sign Up</button>
      </div>
    </form>
  )
}
