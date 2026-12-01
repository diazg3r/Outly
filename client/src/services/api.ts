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
