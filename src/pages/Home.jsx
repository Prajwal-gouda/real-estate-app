import React, { useState } from 'react'
import propertiesData from '../data/properties'
import PropertyCard from '../components/PropertyCard'
import SearchBar from '../components/SearchBar'

export default function Home(){
  // Get all properties including user-posted ones
  const getAllProperties = () => {
    const userPropertiesRaw = localStorage.getItem('user_properties')
    const userProperties = userPropertiesRaw ? JSON.parse(userPropertiesRaw) : []
    return [...propertiesData, ...userProperties]
  }

  const [results, setResults] = useState(getAllProperties())

  const handleSearch = ({ city, maxPrice }) =>{
    let filtered = getAllProperties()
    if(city) filtered = filtered.filter(p => p.location.toLowerCase().includes(city.toLowerCase()))
    if(maxPrice) filtered = filtered.filter(p => p.price <= maxPrice)
    setResults(filtered)
  }

  return (
    <div className="space-y-8">
      <section className="rounded-2xl p-8 md:p-10 shadow-sm fade-in-up" style={{background:'linear-gradient(135deg,#1f2937 0%, #111827 60%, #0b1220 100%)'}}>
        <h1 className="text-3xl md:text-4xl font-extrabold gradient-text">Find your next home</h1>
        <p className="text-slate-300 mt-2">Search featured properties or browse all listings.</p>
        <div className="mt-6 pop-in">
          <div className="glow rounded-xl">
            <SearchBar onSearch={handleSearch} />
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4 text-slate-100">Featured Properties</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {results.map(p => (
            <PropertyCard key={p.id} property={p} />
          ))}
        </div>
      </section>
    </div>
  )
}
