import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import propertiesData from '../data/properties'

export default function PropertyDetails(){
  const { id } = useParams()
  const navigate = useNavigate()
  const property = propertiesData.find(p => p.id === id)

  if(!property) return <div>Property not found</div>

  return (
    <div className="space-y-6">
      <button onClick={()=>navigate(-1)} className="text-sm text-indigo-600">← Back</button>
      <h1 className="text-3xl font-bold">{property.title}</h1>
      <p className="text-gray-500">{property.location}</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <div className="space-y-2">
            {property.images.map((src, idx) => (
              <img key={idx} src={src} alt={`${property.title} ${idx+1}`} className="w-full h-64 object-cover rounded" />
            ))}
          </div>
        </div>
        <div>
          <p className="text-indigo-600 text-2xl font-bold">${property.price.toLocaleString()}</p>
          <p className="mt-4 text-gray-700">{property.description}</p>
          <ul className="mt-4 space-y-1">
            {property.amenities.map((a, i) => <li key={i} className="text-sm text-gray-600">• {a}</li>)}
          </ul>

          <div className="mt-6">
            <a href={`tel:${property.agent.phone}`} className="inline-block px-4 py-2 bg-green-600 text-white rounded">Contact Agent</a>
            <p className="text-sm text-gray-500 mt-2">Agent: {property.agent.name} — {property.agent.phone}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
