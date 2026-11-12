
import { useState } from 'react'
import ApiStatus from '../components/ApiStatus'
import RestaurantCard from '../components/RestaurantCard'
import {
  geocodeLocation,
  getNearbyRestaurants,
  type Restaurant,
} from '../services/api'
import RestaurantFilters from '../components/RestaurantFilters'

export default function HomePage() {
  const [location, setLocation] = useState('Fayetteville, Arkansas')
  const [searchedLocation, setSearchedLocation] = useState('')
  const [restaurants, setRestaurants] = useState<Restaurant[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [hasSearched, setHasSearched] = useState(false)
  const [selectedCuisine, setSelectedCuisine] = useState('all')

  async function handleExplore() {
    if (!location.trim() || loading) return

    setLoading(true)
    setError(null)
    setHasSearched(false)
    setRestaurants([])

    try {
      // Step 1: Convert the city into coordinates
      const coordinates = await geocodeLocation(location.trim())

      // Step 2: Search restaurants near those coordinates
      const results = await getNearbyRestaurants(
        coordinates.latitude,
        coordinates.longitude,
        2000
      )

      // Step 3: Update the interface
      setRestaurants(results)
      setSearchedLocation(coordinates.formatted)
      setHasSearched(true)
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to search for restaurants.'
      )
    } finally {
      setLoading(false)
    }
  }

  const filteredRestaurants = restaurants.filter((restaurant) => {
    if (selectedCuisine === 'all') {
      return true
    }

  return restaurant.cuisine
    ?.split(';')
    .map((cuisine) => cuisine.trim().toLowerCase())
    .includes(selectedCuisine) ?? false
})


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

        <form
          onSubmit={(event) => {
            event.preventDefault()
            void handleExplore()
          }}
          className="mx-auto mt-8 flex max-w-xl flex-col gap-3 sm:flex-row"
        >
          <input
            type="text"
            value={location}
            onChange={(event) => setLocation(event.target.value)}
            placeholder="Enter a city, e.g. Bentonville, Arkansas"
            aria-label="Search location"
            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 focus:border-indigo-500 focus:outline-none"
          />

          <button
            type="submit"
            disabled={loading || !location.trim()}
            className="rounded-xl bg-indigo-600 px-8 py-3 font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-50"
          >
            {loading ? 'Searching...' : 'Start Exploring'}
          </button>
        </form>

        <ApiStatus />
      </section>

      {error && (
        <p role="alert" className="mt-8 text-center text-red-600">
          {error}
        </p>
      )}

      {hasSearched && !loading && !error && (
        <section className="mx-auto mt-16 max-w-6xl">
          <h2 className="mb-6 text-2xl font-bold text-slate-900">
            Restaurants near {searchedLocation}
          </h2>
          <RestaurantFilters
            selectedCuisine={selectedCuisine}
            onCuisineChange={setSelectedCuisine}
          />


          {filteredRestaurants.length === 0 ? (
            <p className="mt-6 text-slate-600">
              {restaurants.length === 0
                ? 'No restaurants found in this area.'
                : 'No restaurants match your selected filters.'}
            </p>
          ) : (
            <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredRestaurants.map((restaurant) => (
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
