import { useState } from 'react'
import { Show, useAuth } from '@clerk/react'
import { saveFavorite, removeFavorite } from '../services/api'
import type { Restaurant } from '../services/api'

type RestaurantCardProps = {
  restaurant: Restaurant
}

export default function RestaurantCard({
  restaurant,
}: RestaurantCardProps) {
  const { getToken } = useAuth()
  const [isFavorite, setIsFavorite] = useState(false)
  const [loading, setLoading] = useState(false)

  async function handleFavorite() {
    setLoading(true)

    try {
      const token = await getToken()

      if (!token) {
        return
      }

      if (isFavorite) {
        await removeFavorite(token, restaurant.id)
        setIsFavorite(false)
      } else {
        await saveFavorite(token, restaurant)
        setIsFavorite(true)
      }
    } catch (error) {
      console.error('Error updating favorite:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-6 text-left shadow-sm transition hover:shadow-md">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-xl font-semibold text-slate-900">
          {restaurant.name}
        </h3>

        <Show when="signed-in">
          <button
            type="button"
            onClick={handleFavorite}
            disabled={loading}
            aria-label={isFavorite ? 'Remove favorite' : 'Save favorite'}
            aria-pressed={isFavorite}
            className={`text-2xl transition disabled:opacity-50 ${
              isFavorite ? 'text-red-500' : 'text-slate-400'
            }`}
          >
            {isFavorite ? '♥' : '♡'}
          </button>
        </Show>
      </div>

      <p className="mt-2 text-sm capitalize text-indigo-600">
        {restaurant.cuisine?.replaceAll('_', ' ') ?? 'Cuisine unavailable'}
      </p>

      <p className="mt-3 text-sm text-slate-600">
        {restaurant.address}
      </p>

      {restaurant.distance !== null && (
        <p className="mt-3 text-sm font-medium text-slate-700">
          {restaurant.distance} meters away
        </p>
      )}

      {restaurant.outdoorSeating === true && (
        <span className="mt-4 inline-block rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-800">
          Outdoor seating
        </span>
      )}
    </article>
  )
}