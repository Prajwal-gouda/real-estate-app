import React, { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import PropertyCard from '../components/PropertyCard'
import propertiesData from '../data/properties'

export default function Favorites(){
  const { user } = useAuth()
  const [favorites, setFavorites] = useState([])

  useEffect(() => {
    loadFavorites()
  }, [])

  const loadFavorites = () => {
    const favoritesRaw = localStorage.getItem('favorites')
    const allFavorites = favoritesRaw ? JSON.parse(favoritesRaw) : {}
    const userFavorites = allFavorites[user.email] || []
    setFavorites(userFavorites)
  }

  const removeFavorite = (propertyId) => {
    const favoritesRaw = localStorage.getItem('favorites')
    const allFavorites = favoritesRaw ? JSON.parse(favoritesRaw) : {}
    const userFavorites = allFavorites[user.email] || []
    
    allFavorites[user.email] = userFavorites.filter(id => id !== propertyId)
    localStorage.setItem('favorites', JSON.stringify(allFavorites))
    loadFavorites()
  }

  // Get all properties (from default data + user posted)
  const getAllProperties = () => {
    const userPropertiesRaw = localStorage.getItem('user_properties')
    const userProperties = userPropertiesRaw ? JSON.parse(userPropertiesRaw) : []
    return [...propertiesData, ...userProperties]
  }

  const favoriteProperties = getAllProperties().filter(p => favorites.includes(p.id))

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">My Favorites</h1>
      <p className="text-gray-600">Properties you've saved for later</p>

      {favoriteProperties.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">You haven't saved any properties yet.</p>
          <p className="text-gray-400 mt-2">Browse properties and click the heart icon to save them here.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {favoriteProperties.map(property => (
            <div key={property.id} className="relative">
              <PropertyCard property={property} />
              <button
                onClick={() => removeFavorite(property.id)}
                className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full hover:bg-red-600"
              >
                ❤️ Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
