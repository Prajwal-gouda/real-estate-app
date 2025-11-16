import React from 'react'
import { useLocation } from 'react-router-dom'
import SearchBar from '../components/SearchBar'
import propertiesData from '../data/properties'
import PropertyCard from '../components/PropertyCard'

function useQuery(){
  const { search } = useLocation()
  return React.useMemo(()=> new URLSearchParams(search), [search])
}

export default function Properties(){
  const query = useQuery()
  const city = query.get('city')
  const maxPrice = query.get('maxPrice') ? Number(query.get('maxPrice')) : null

  // Get all properties including user-posted ones
  const getAllProperties = () => {
    const userPropertiesRaw = localStorage.getItem('user_properties')
    const userProperties = userPropertiesRaw ? JSON.parse(userPropertiesRaw) : []
    return [...propertiesData, ...userProperties]
  }

  let list = getAllProperties()
  if(city) list = list.filter(p => p.location.toLowerCase().includes(city.toLowerCase()))
  if(maxPrice) list = list.filter(p => p.price <= maxPrice)

  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">All Properties</h1>
      <div className="mb-6">
        <SearchBar />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {list.map(p => (
          <PropertyCard key={p.id} property={p} />
        ))}
      </div>
    </div>
  )
}
