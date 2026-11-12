
type RestaurantFiltersProps = {
  selectedCuisine: string
  onCuisineChange: (cuisine: string) => void
  selectedRadius: number
  onRadiusChange: (radius: number) => void
  outdoorOnly: boolean
  onOutdoorChange: (enabled: boolean) => void
}

export default function RestaurantFilters({
  selectedCuisine,
  onCuisineChange,
  selectedRadius,
  onRadiusChange,
  outdoorOnly,
  onOutdoorChange,
}: RestaurantFiltersProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6">
      <h3 className="text-lg font-semibold text-slate-900">
        Filter Restaurants
      </h3>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {/* Cuisine Filter */}
        <div>
          <label
            htmlFor="cuisine"
            className="block text-sm font-medium text-slate-700"
          >
            Cuisine
          </label>

          <select
            id="cuisine"
            value={selectedCuisine}
            onChange={(event) => onCuisineChange(event.target.value)}
            className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3"
          >
            <option value="all">All cuisines</option>
            <option value="italian">Italian</option>
            <option value="mexican">Mexican</option>
            <option value="thai">Thai</option>
            <option value="japanese">Japanese</option>
            <option value="burger">Burgers</option>
            <option value="pizza">Pizza</option>
          </select>
        </div>

        {/* Search Radius Filter */}
        <div>
          <label
            htmlFor="radius"
            className="block text-sm font-medium text-slate-700"
          >
            Search Radius
          </label>

          <select
            id="radius"
            value={selectedRadius}
            onChange={(event) =>
              onRadiusChange(Number(event.target.value))
            }
            className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3"
          >
            <option value={1000}>1 km</option>
            <option value={2000}>2 km</option>
            <option value={5000}>5 km</option>
            <option value={10000}>10 km</option>
          </select>
        </div>
      </div>

      {/* Outdoor Seating Filter */}
      <div className="mt-6 border-t border-slate-200 pt-4">
        <label className="flex cursor-pointer items-center gap-3">
          <input
            type="checkbox"
            checked={outdoorOnly}
            onChange={(event) =>
              onOutdoorChange(event.target.checked)
            }
            className="h-4 w-4 accent-indigo-600"
          />

          <span className="text-sm font-medium text-slate-700">
            Outdoor seating only
          </span>
        </label>
      </div>
    </div>
  )
}
