import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function SearchBar({ onSearch }){
  const [city, setCity] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (e) =>{
    e.preventDefault()
    const filters = { city: city.trim(), maxPrice: maxPrice ? Number(maxPrice) : null }
    if(onSearch) onSearch(filters)
    // navigate to properties page with query params
    const params = new URLSearchParams()
    if(filters.city) params.set('city', filters.city)
    if(filters.maxPrice) params.set('maxPrice', String(filters.maxPrice))
    navigate(`/properties?${params.toString()}`)
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white/90 backdrop-blur p-4 rounded-xl shadow flex flex-col md:flex-row gap-3">
      <input 
        value={city} 
        onChange={(e)=>setCity(e.target.value)} 
        placeholder="City (e.g., Mumbai)" 
        className="flex-1 px-3 py-2 border rounded focus:ring-2 focus:ring-indigo-500 focus:border-transparent" 
      />
      <input 
        value={maxPrice} 
        onChange={(e)=>setMaxPrice(e.target.value)} 
        placeholder="Max price" 
        type="number" 
        className="w-full md:w-40 px-3 py-2 border rounded focus:ring-2 focus:ring-indigo-500 focus:border-transparent" 
      />
      <button type="submit" className="px-5 py-2 rounded btn-gradient shadow hover:shadow-lg">Search</button>
    </form>
  )
}
