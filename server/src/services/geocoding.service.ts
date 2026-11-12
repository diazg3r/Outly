
type GeoapifyGeocodingFeature = {
  properties: {
    formatted: string
    lat: number
    lon: number
  }
}

type GeoapifyGeocodingResponse = {
  features: GeoapifyGeocodingFeature[]
}

export async function geocodeLocation(location: string) {
  const apiKey = process.env.GEOAPIFY_API_KEY

  if (!apiKey) {
    throw new Error('GEOAPIFY_API_KEY is missing')
  }

  const url = new URL(
    'https://api.geoapify.com/v1/geocode/search'
  )

  url.searchParams.set('text', location)
  url.searchParams.set('limit', '1')
  url.searchParams.set('apiKey', apiKey)

  const response = await fetch(url)

  if (!response.ok) {
    throw new Error(
      `Geoapify geocoding request failed: ${response.status}`
    )
  }

  const data =
    (await response.json()) as GeoapifyGeocodingResponse

  if (data.features.length === 0) {
    return null
  }

  const result = data.features[0].properties

  return {
    formatted: result.formatted,
    latitude: result.lat,
    longitude: result.lon,
  }
}
