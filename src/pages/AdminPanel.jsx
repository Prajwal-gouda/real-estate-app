import React, { useState } from 'react'
import { useAuth } from '../context/AuthContext'

export default function AdminPanel(){
  const { user } = useAuth()
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    location: '',
    price: '',
    description: '',
    beds: '',
    baths: '',
    sqft: '',
    imageUrl: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Get existing properties
    const propertiesRaw = localStorage.getItem('user_properties')
    const properties = propertiesRaw ? JSON.parse(propertiesRaw) : []
    
    // Create new property
    const newProperty = {
      id: Date.now().toString(),
      title: formData.title,
      location: formData.location,
      price: parseInt(formData.price),
      images: [formData.imageUrl || 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&auto=format&fit=crop&q=80'],
      description: formData.description,
      amenities: [
        `${formData.beds} Beds`,
        `${formData.baths} Baths`,
        `${formData.sqft} sqft`
      ],
      agent: { name: user.name, email: user.email },
      postedBy: user.email
    }
    
    properties.push(newProperty)
    localStorage.setItem('user_properties', JSON.stringify(properties))
    
    // Reset form
    setFormData({
      title: '',
      location: '',
      price: '',
      description: '',
      beds: '',
      baths: '',
      sqft: '',
      imageUrl: ''
    })
    setShowForm(false)
    alert('Property listed successfully!')
  }

  const getUserProperties = () => {
    const propertiesRaw = localStorage.getItem('user_properties')
    const properties = propertiesRaw ? JSON.parse(propertiesRaw) : []
    return properties.filter(p => p.postedBy === user.email)
  }

  const deleteProperty = (id) => {
    if(window.confirm('Are you sure you want to delete this property?')){
      const propertiesRaw = localStorage.getItem('user_properties')
      const properties = propertiesRaw ? JSON.parse(propertiesRaw) : []
      const updated = properties.filter(p => p.id !== id)
      localStorage.setItem('user_properties', JSON.stringify(updated))
      window.location.reload()
    }
  }

  const myProperties = getUserProperties()

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Admin Panel - My Listings</h1>
        <button 
          onClick={() => setShowForm(!showForm)}
          className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
        >
          {showForm ? 'Cancel' : '+ Add New Property'}
        </button>
      </div>

      {showForm && (
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Add New Property</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Property Title</label>
                <input 
                  type="text" 
                  required
                  value={formData.title}
                  onChange={e => setFormData({...formData, title: e.target.value})}
                  className="mt-1 block w-full px-3 py-2 border rounded"
                  placeholder="Modern Family House"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Location</label>
                <input 
                  type="text" 
                  required
                  value={formData.location}
                  onChange={e => setFormData({...formData, location: e.target.value})}
                  className="mt-1 block w-full px-3 py-2 border rounded"
                  placeholder="Mumbai, Bangalore, etc."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Price ($)</label>
                <input 
                  type="number" 
                  required
                  value={formData.price}
                  onChange={e => setFormData({...formData, price: e.target.value})}
                  className="mt-1 block w-full px-3 py-2 border rounded"
                  placeholder="1200000"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Square Feet</label>
                <input 
                  type="number" 
                  required
                  value={formData.sqft}
                  onChange={e => setFormData({...formData, sqft: e.target.value})}
                  className="mt-1 block w-full px-3 py-2 border rounded"
                  placeholder="1200"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Bedrooms</label>
                <input 
                  type="number" 
                  required
                  value={formData.beds}
                  onChange={e => setFormData({...formData, beds: e.target.value})}
                  className="mt-1 block w-full px-3 py-2 border rounded"
                  placeholder="3"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Bathrooms</label>
                <input 
                  type="number" 
                  required
                  value={formData.baths}
                  onChange={e => setFormData({...formData, baths: e.target.value})}
                  className="mt-1 block w-full px-3 py-2 border rounded"
                  placeholder="2"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Description</label>
              <textarea 
                required
                value={formData.description}
                onChange={e => setFormData({...formData, description: e.target.value})}
                className="mt-1 block w-full px-3 py-2 border rounded"
                rows="3"
                placeholder="A spacious, modern home..."
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Image URL (Optional)</label>
              <input 
                type="url"
                value={formData.imageUrl}
                onChange={e => setFormData({...formData, imageUrl: e.target.value})}
                className="mt-1 block w-full px-3 py-2 border rounded"
                placeholder="https://..."
              />
            </div>
            <button 
              type="submit"
              className="w-full px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
            >
              Post Property
            </button>
          </form>
        </div>
      )}

      <div>
        <h2 className="text-xl font-semibold mb-4">My Posted Properties ({myProperties.length})</h2>
        {myProperties.length === 0 ? (
          <p className="text-gray-600">You haven't posted any properties yet.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {myProperties.map(property => (
              <div key={property.id} className="bg-white rounded-lg shadow overflow-hidden">
                <img src={property.images[0]} alt={property.title} className="w-full h-48 object-cover" />
                <div className="p-4">
                  <h3 className="text-lg font-semibold">{property.title}</h3>
                  <p className="text-sm text-gray-500">{property.location}</p>
                  <p className="mt-2 text-indigo-600 font-bold">${property.price.toLocaleString()}</p>
                  <div className="mt-4 flex gap-2">
                    <button 
                      onClick={() => deleteProperty(property.id)}
                      className="flex-1 px-3 py-2 bg-red-600 text-white rounded hover:bg-red-700"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
