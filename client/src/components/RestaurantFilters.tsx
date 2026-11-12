
type RestaurantFiltersProps = {
  selectedCuisine: string
  onCuisineChange: (cuisine: string) => void
}

export default function RestaurantFilters({
  selectedCuisine,
  onCuisineChange,
}: RestaurantFiltersProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6">
      <h3 className="text-lg font-semibold text-slate-900">
        Filter Restaurants
      </h3>

      <div className="mt-4">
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
    </div>
  )
}
