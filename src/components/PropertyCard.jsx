import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function PropertyCard({ property }){
  const { user } = useAuth()
  const [isFavorite, setIsFavorite] = useState(false)

  useEffect(() => {
    if(user && user.role === 'client'){
      checkFavorite()
    }
  }, [user])

  const checkFavorite = () => {
    const favoritesRaw = localStorage.getItem('favorites')
    const allFavorites = favoritesRaw ? JSON.parse(favoritesRaw) : {}
    const userFavorites = allFavorites[user.email] || []
    setIsFavorite(userFavorites.includes(property.id))
  }

  const toggleFavorite = () => {
    if(!user) return

    const favoritesRaw = localStorage.getItem('favorites')
    const allFavorites = favoritesRaw ? JSON.parse(favoritesRaw) : {}
    const userFavorites = allFavorites[user.email] || []

    if(isFavorite){
      allFavorites[user.email] = userFavorites.filter(id => id !== property.id)
    } else {
      allFavorites[user.email] = [...userFavorites, property.id]
    }

    localStorage.setItem('favorites', JSON.stringify(allFavorites))
    setIsFavorite(!isFavorite)
  }

  return (
    <div className="group bg-white/95 rounded-lg shadow transition hover:-translate-y-1 hover:shadow-2xl overflow-hidden relative fade-in-up">
      <div className="overflow-hidden">
        <img src={property.images[0]} alt={property.title} className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105" />
      </div>
      {user && user.role === 'client' && (
        <button
          onClick={toggleFavorite}
          className="absolute top-2 right-2 bg-white p-2 rounded-full shadow hover:bg-gray-100"
          title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          {isFavorite ? '❤️' : '🤍'}
        </button>
      )}
      <div className="p-4">
        <h3 className="text-lg font-semibold text-slate-900">{property.title}</h3>
        <p className="text-sm text-gray-600">{property.location}</p>
        <p className="mt-2 text-indigo-600 font-bold">${property.price.toLocaleString()}</p>
        <div className="mt-4">
          <Link to={`/properties/${property.id}`} className="inline-block px-4 py-2 rounded btn-gradient hover:opacity-95">View Details</Link>
        </div>
      </div>
    </div>
  )
}
