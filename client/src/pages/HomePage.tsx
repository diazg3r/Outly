
import { useState } from 'react'
import ApiStatus from '../components/ApiStatus'
import RestaurantCard from '../components/RestaurantCard'
import {
  getNearbyRestaurants,
  type Restaurant,
} from '../services/api'

export default function HomePage() {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [hasSearched, setHasSearched] = useState(false)

  async function handleExplore() {
    setLoading(true)
    setError(null)
    setHasSearched(true)

    try {
      const results = await getNearbyRestaurants(
        36.0626,
        -94.1574,
        2000
      )

      setRestaurants(results)
    } catch {
      setError('Unable to load restaurants. Please try again.')
      setRestaurants([])
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-[80vh] px-6 py-16">
      <section className="mx-auto max-w-4xl text-center">
        <h1 className="text-5xl font-bold tracking-tight text-slate-900">
          Discover your next experience.
        </h1>

        <p className="mt-6 text-lg text-slate-600">
          Find restaurants and activities tailored to your
          location, occasion, and preferences.
        </p>

        <button
          onClick={handleExplore}
          disabled={loading}
          className="mt-8 rounded-xl bg-indigo-600 px-8 py-3 font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-50"
        >
          {loading ? 'Searching...' : 'Start Exploring'}
        </button>

        <ApiStatus />
      </section>

      {error && (
        <p className="mt-8 text-center text-red-600">
          {error}
        </p>
      )}

      {hasSearched && !loading && !error && (
        <section className="mx-auto mt-16 max-w-6xl">
          <h2 className="mb-6 text-2xl font-bold text-slate-900">
            Restaurants in Fayetteville
          </h2>

          {restaurants.length === 0 ? (
            <p>No restaurants found in this area.</p>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {restaurants.map((restaurant) => (
                <RestaurantCard
                  key={restaurant.id}
                  restaurant={restaurant}
                />
              ))}
            </div>
          )}
        </section>
      )}
    </main>
  )
}
