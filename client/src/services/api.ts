const API_URL = 'http://localhost:3000'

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
