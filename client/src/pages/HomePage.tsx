
import { useState, useEffect } from 'react'
import { useAuth } from '@clerk/react'
import ApiStatus from '../components/ApiStatus'
import RestaurantCard from '../components/RestaurantCard'
import RestaurantFilters from '../components/RestaurantFilters'
import {
  geocodeLocation,
  getNearbyRestaurants,
  getFavorites,
  saveFavorite,
  removeFavorite,
  syncAuthenticatedUser,
  type Restaurant,
} from '../services/api'

export default function HomePage() {
  // Search state
  const { isLoaded, isSignedIn, userId, getToken } = useAuth()
  const [favoriteIds, setFavoriteIds] = useState<string[]>([])
  const [favoritesLoading, setFavoritesLoading] = useState(true)
  const [favoritesError, setFavoritesError] = useState<string | null>(null)

  const [location, setLocation] = useState('Fayetteville, Arkansas')
  const [searchedLocation, setSearchedLocation] = useState('')
  const [restaurants, setRestaurants] = useState<Restaurant[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [hasSearched, setHasSearched] = useState(false)

  // Filter state
  const [selectedCuisine, setSelectedCuisine] = useState('all')
  const [selectedRadius, setSelectedRadius] = useState(2000)
  const [outdoorOnly, setOutdoorOnly] = useState(false)
  // Load saved favorites when authentication changes
useEffect(() => {
  let cancelled = false

  async function loadFavorites() {
    setFavoriteIds([])
    setFavoritesError(null)
    setFavoritesLoading(true)

    if (!isLoaded) return

    if (!isSignedIn || !userId) {
      setFavoritesLoading(false)
      return
    }

    try {
      const token = await getToken()

      if (!token) {
        throw new Error('Authentication token unavailable')
      }

      await syncAuthenticatedUser(token)

      const favorites = await getFavorites(token)

      if (!cancelled) {
        setFavoriteIds(
          favorites.map((favorite) => favorite.restaurantId)
        )
      }
    } catch (error) {
      if (!cancelled) {
        setFavoritesError('Unable to load favorites')
        console.error(error)
      }
    } finally {
      if (!cancelled) {
        setFavoritesLoading(false)
      }
    }
  }

  void loadFavorites()

  return () => {
    cancelled = true
  }
}, [isLoaded, isSignedIn, userId, getToken])


// Save or remove a favorite restaurant
async function handleToggleFavorite(restaurant: Restaurant) {
  if (!isSignedIn || favoritesLoading || favoritesError) return

  try {
    const token = await getToken()

    if (!token) return

    if (favoriteIds.includes(restaurant.id)) {
      await removeFavorite(token, restaurant.id)

      setFavoriteIds((previous) =>
        previous.filter((id) => id !== restaurant.id)
      )
    } else {
      await saveFavorite(token, restaurant)

      setFavoriteIds((previous) =>
        [...new Set([...previous, restaurant.id])]
      )
    }
  } catch (error) {
    console.error('Error updating favorite:', error)
    setFavoritesError('Unable to update favorite')
  }
}
  // Search restaurants based on the selected location and radius
  async function handleExplore() {
    if (!location.trim() || loading) return

    setLoading(true)
    setError(null)
    setHasSearched(false)
    setRestaurants([])

    try {
      // Step 1: Convert the location into coordinates
      const coordinates = await geocodeLocation(location.trim())

      // Step 2: Retrieve restaurants within the selected radius
      const results = await getNearbyRestaurants(
        coordinates.latitude,
        coordinates.longitude,
        selectedRadius
      )

      // Step 3: Update the restaurant results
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

  // Filter restaurants by cuisine and outdoor seating
  const filteredRestaurants = restaurants.filter((restaurant) => {
    const matchesCuisine =
      selectedCuisine === 'all' ||
      (restaurant.cuisine
        ?.split(';')
        .map((cuisine) => cuisine.trim().toLowerCase())
        .includes(selectedCuisine) ?? false)

    const matchesOutdoor =
      !outdoorOnly || restaurant.outdoorSeating === true

    return matchesCuisine && matchesOutdoor
  })

  return (
    <main className="min-h-[80vh] px-6 py-16">
      {/* Homepage introduction */}
      <section className="mx-auto max-w-4xl text-center">
        <h1 className="text-5xl font-bold tracking-tight text-slate-900">
          Discover your next experience.
        </h1>

        <p className="mt-6 text-lg text-slate-600">
          Find restaurants and activities tailored to your
          location, occasion, and preferences.
        </p>

        {/* Location search form */}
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

      {/* Error message */}
      {error && (
        <p role="alert" className="mt-8 text-center text-red-600">
          {error}
        </p>
      )}

      {/* Restaurant results */}
      {hasSearched && !loading && !error && (
        <section className="mx-auto mt-16 max-w-6xl">
          <h2 className="mb-6 text-2xl font-bold text-slate-900">
            Restaurants near {searchedLocation}
          </h2>

          {/* Restaurant filters */}
          <RestaurantFilters
            selectedCuisine={selectedCuisine}
            onCuisineChange={setSelectedCuisine}
            selectedRadius={selectedRadius}
            onRadiusChange={setSelectedRadius}
            outdoorOnly={outdoorOnly}
            onOutdoorChange={setOutdoorOnly}
          />

          {/* Filtered restaurant cards */}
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
                  isFavorite={favoriteIds.includes(restaurant.id)}
                  favoritesDisabled={favoritesLoading || !!favoritesError}
                  onToggleFavorite={() => handleToggleFavorite(restaurant)}
                />
              ))}
            </div>
          )}
        </section>
      )}
    </main>
  )
}
