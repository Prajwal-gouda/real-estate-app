import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useState } from 'react'
import Modal from './Modal'
import LoginForm from './LoginForm'

export default function Navbar(){
  const { user, logout } = useAuth()
  const [open, setOpen] = useState(false)

  return (
    <nav className="bg-slate-900/80 backdrop-blur shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center">
            <Link to="/" className="text-2xl font-extrabold gradient-text">RealEstate</Link>
          </div>
          <div className="hidden md:flex items-center space-x-6">
            <Link to="/" className="text-slate-200 hover:text-white">Home</Link>
            <Link to="/properties" className="text-slate-200 hover:text-white">Properties</Link>
            <Link to="/about" className="text-slate-200 hover:text-white">About</Link>
            <Link to="/contact" className="text-slate-200 hover:text-white">Contact</Link>
            {user ? (
              <>
                {user.role === 'admin' ? (
                  <Link to="/admin" className="text-slate-200 hover:text-white">My Listings</Link>
                ) : (
                  <Link to="/favorites" className="text-slate-200 hover:text-white">Favorites</Link>
                )}
                <span className="text-sm text-slate-300">{user.name} ({user.role})</span>
                <button onClick={logout} className="px-3 py-1 bg-slate-800 text-slate-200 rounded">Logout</button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-slate-200 hover:text-white">Login / Sign Up</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
