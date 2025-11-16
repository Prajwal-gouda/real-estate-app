import React from 'react'
import propertiesData from '../data/properties'
import PropertyCard from '../components/PropertyCard'

export default function MyListings(){
  // For demo, show all properties as "my listings" — replace with real user-owned filter later
  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">My Listings</h1>
      <p className="text-sm text-gray-600 mb-4">(Demo) Properties associated with your account.</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {propertiesData.map(p => (
          <PropertyCard key={p.id} property={p} />
        ))}
      </div>
    </div>
  )
}
