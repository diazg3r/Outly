import { useEffect, useState } from 'react'
import { useAuth } from '@clerk/react'
import {
  getFavorites,
  removeFavorite,
  syncAuthenticatedUser,
  type Favorite,
} from '../services/api'
import RestaurantCard from '../components/RestaurantCard'

export default function FavoritesPage() {
  const { isLoaded, isSignedIn, userId, getToken } = useAuth()

  const [favorites, setFavorites] = useState<Favorite[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false

    async function loadFavorites() {
      setFavorites([])
      setError(null)
      setLoading(true)

      if (!isLoaded) return

      if (!isSignedIn || !userId) {
        setLoading(false)
        return
      }

      try {
        const token = await getToken()

        if (!token) {
          throw new Error('Authentication token unavailable')
        }

        await syncAuthenticatedUser(token)

        const results = await getFavorites(token)

        if (!cancelled) {
          setFavorites(results)
        }
      } catch (error) {
        if (!cancelled) {
          setError('Unable to load favorites.')
          console.error(error)
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    void loadFavorites()

    return () => {
      cancelled = true
    }
  }, [isLoaded, isSignedIn, userId, getToken])

  async function handleRemove(restaurantId: string) {
    try {
      setError(null)

      const token = await getToken()

      if (!token) return

      await removeFavorite(token, restaurantId)

      setFavorites((previous) =>
        previous.filter(
          (favorite) => favorite.restaurantId !== restaurantId
        )
      )
    } catch (error) {
      setError('Unable to remove favorite.')
      console.error(error)
    }
  }

  if (!isLoaded || loading) {
    return (
      <p className="mt-16 text-center text-slate-600">
        Loading favorites...
      </p>
    )
  }

  if (!isSignedIn) {
    return (
      <p className="mt-16 text-center text-slate-600">
        Please sign in to view your favorites.
      </p>
    )
  }

  return (
    <main className="mx-auto min-h-[80vh] max-w-6xl px-6 py-16">
      <h1 className="text-4xl font-bold text-slate-900">
        My Favorites
      </h1>

      <p className="mt-3 text-slate-600">
        All your favorite restaurants in one place.
      </p>

      {error && (
        <p role="alert" className="mt-6 text-red-600">
          {error}
        </p>
      )}

      {favorites.length === 0 && !error ? (
        <p className="mt-10 text-slate-500">
          You haven't saved any restaurants yet.
        </p>
      ) : (
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {favorites.map((favorite) => (
            <RestaurantCard
              key={favorite.id}
              restaurant={{
                id: favorite.restaurantId,
                name: favorite.name,
                address: favorite.address,
                cuisine: favorite.cuisine,
                outdoorSeating: favorite.outdoorSeating,
                latitude: favorite.latitude,
                longitude: favorite.longitude,
                distance: null,
              }}
              isFavorite={true}
              favoritesDisabled={false}
              onToggleFavorite={() =>
                handleRemove(favorite.restaurantId)
              }
            />
          ))}
        </div>
      )}
    </main>
  )
}