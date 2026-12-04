const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

export async function checkApiHealth() {
  const response = await fetch(`${API_URL}/api/health`)

  if (!response.ok) {
    throw new Error('Failed to connect to Outly API')
  }

  return response.json()
}

export type Restaurant = {
  id: string
  name: string
  address: string
  cuisine: string | null
  outdoorSeating: boolean | null
  distance: number | null
  longitude: number
  latitude: number
}

type RestaurantsResponse = {
  count: number
  restaurants: Restaurant[]
}

export async function getNearbyRestaurants(
  latitude: number,
  longitude: number,
  radius = 2000
): Promise<Restaurant[]> {
  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    radius: String(radius),
  })

  const response = await fetch(
    `${API_URL}/api/places?${params.toString()}`
  )

  if (!response.ok) {
    throw new Error('Failed to retrieve restaurants')
  }

  const data = (await response.json()) as RestaurantsResponse

  return data.restaurants
}

export type GeocodedLocation = {
  formatted: string
  latitude: number
  longitude: number
}

export async function geocodeLocation(
  location: string
): Promise<GeocodedLocation> {
  const params = new URLSearchParams({
    location,
  })

  const response = await fetch(
    `${API_URL}/api/geocoding?${params.toString()}`
  )

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error('Location not found. Try another city.')
    }

    throw new Error('Unable to search for this location.')
  }

  return (await response.json()) as GeocodedLocation
}

export async function getAuthenticatedUser(token: string) {
  const response = await fetch(`${API_URL}/api/auth/me`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })

  if (!response.ok) {
    throw new Error('Failed to authenticate user')
  }

  return response.json()
}

export async function syncAuthenticatedUser(token: string) {
  const response = await fetch(`${API_URL}/api/users/sync`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })

  if (!response.ok) {
    throw new Error('Failed to synchronize user')
  }

  return response.json()
}
export type Favorite = {
  id: number
  userId: number
  restaurantId: string
  name: string
  address: string
  cuisine: string | null
  outdoorSeating: boolean | null
  latitude: number
  longitude: number
  createdAt: string
}

// Retrieve favorite restaurants
export async function getFavorites(
  token: string
): Promise<Favorite[]> {
  const response = await fetch(`${API_URL}/api/favorites`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })

  if (!response.ok) {
    throw new Error('Failed to retrieve favorites')
  }

  return response.json()
}

// Save a favorite restaurant
export async function saveFavorite(
  token: string,
  restaurant: Restaurant
): Promise<Favorite> {
  const response = await fetch(`${API_URL}/api/favorites`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      restaurantId: restaurant.id,
      name: restaurant.name,
      address: restaurant.address,
      cuisine: restaurant.cuisine,
      outdoorSeating: restaurant.outdoorSeating,
      latitude: restaurant.latitude,
      longitude: restaurant.longitude,
    }),
  })

  if (!response.ok) {
    throw new Error('Failed to save favorite')
  }

  return response.json()
}

// Remove a favorite restaurant
export async function removeFavorite(
  token: string,
  restaurantId: string
): Promise<void> {
  const response = await fetch(
    `${API_URL}/api/favorites/${encodeURIComponent(restaurantId)}`,
    {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  )

  if (!response.ok) {
    throw new Error('Failed to remove favorite')
  }
}
