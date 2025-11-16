import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Properties from './pages/Properties'
import PropertyDetails from './pages/PropertyDetails'
import About from './pages/About'
import Contact from './pages/Contact'
import Login from './pages/Login'
import AdminPanel from './pages/AdminPanel'
import Favorites from './pages/Favorites'
import RequireAuth from './components/RequireAuth'

export default function App(){
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-7xl mx-auto px-4 py-8 w-full">
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/properties" element={<Properties/>} />
          <Route path="/properties/:id" element={<PropertyDetails/>} />
          <Route path="/login" element={<Login/>} />
          <Route path="/admin" element={<RequireAuth><AdminPanel/></RequireAuth>} />
          <Route path="/favorites" element={<RequireAuth><Favorites/></RequireAuth>} />
          <Route path="/about" element={<About/>} />
          <Route path="/contact" element={<Contact/>} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
