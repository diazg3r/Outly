import { useState } from 'react'
import { Show } from '@clerk/react'
import type { Restaurant } from '../services/api'

type RestaurantCardProps = {
  restaurant: Restaurant
  isFavorite: boolean
  favoritesDisabled: boolean
  onToggleFavorite: () => Promise<void>
}

export default function RestaurantCard({
  restaurant,
  isFavorite,
  favoritesDisabled,
  onToggleFavorite,
}: RestaurantCardProps) {
  const [loading, setLoading] = useState(false)

  async function handleFavorite() {
    if (loading || favoritesDisabled) return

    setLoading(true)

    try {
      await onToggleFavorite()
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
            disabled={loading || favoritesDisabled}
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