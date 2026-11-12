
//Data transformation for Geoapify API response
type GeoapifyFeature = {
  properties: {
    place_id: string;
    name?: string;
    formatted?: string;
    distance?: number;
    catering?: {
      cuisine?: string;
    };
    facilities?: {
      outdoor_seating?: boolean;
    };
  };
  geometry: {
    coordinates: number[];
  };
};

type GeoapifyResponse = {
  features: GeoapifyFeature[];
};

export async function getNearbyRestaurants(
  latitude: number,
  longitude: number,
  radius = 2000
) {
  const apiKey = process.env.GEOAPIFY_API_KEY;

  if (!apiKey) {
    throw new Error("GEOAPIFY_API_KEY is missing");
  }

  const url = new URL("https://api.geoapify.com/v2/places");

  url.searchParams.set("categories", "catering.restaurant");
  url.searchParams.set(
    "filter",
    `circle:${longitude},${latitude},${radius}`
  );
  url.searchParams.set(
    "bias",
    `proximity:${longitude},${latitude}`
  );
  url.searchParams.set("limit", "20");
  url.searchParams.set("apiKey", apiKey);

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(
      `Geoapify request failed: ${response.status}`
    );
  }

  const data = (await response.json()) as GeoapifyResponse;

  return data.features.map((feature) => ({
    id: feature.properties.place_id,
    name: feature.properties.name ?? "Unnamed Restaurant",
    address: feature.properties.formatted ?? "Address unavailable",
    cuisine: feature.properties.catering?.cuisine ?? null,
    outdoorSeating:
      feature.properties.facilities?.outdoor_seating ?? null,
    distance: feature.properties.distance ?? null,
    longitude: feature.geometry.coordinates[0],
    latitude: feature.geometry.coordinates[1],
  }));
}
