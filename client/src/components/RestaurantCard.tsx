
import type { Restaurant } from '../services/api'

type RestaurantCardProps = {
  restaurant: Restaurant
}

export default function RestaurantCard({
  restaurant,
}: RestaurantCardProps) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-6 text-left shadow-sm transition hover:shadow-md">
      <h3 className="text-xl font-semibold text-slate-900">
        {restaurant.name}
      </h3>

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
