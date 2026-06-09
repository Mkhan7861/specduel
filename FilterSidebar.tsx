interface FilterSidebarProps {
  brands: string[];
  selectedBrand: string;
  onBrandChange: (brand: string) => void;
  minPrice: string;
  maxPrice: string;
  onMinPriceChange: (v: string) => void;
  onMaxPriceChange: (v: string) => void;
  minRating: string;
  onMinRatingChange: (v: string) => void;
  sort: string;
  onSortChange: (v: string) => void;
}

export function FilterSidebar({
  brands, selectedBrand, onBrandChange,
  minPrice, maxPrice, onMinPriceChange, onMaxPriceChange,
  minRating, onMinRatingChange,
  sort, onSortChange,
}: FilterSidebarProps) {
  return (
    <aside className="bg-white rounded border border-gray-200 p-4 space-y-5 sticky top-4">
      {/* Sort */}
      <div>
        <h3 className="font-bold text-sm text-[#0F1111] mb-2">Sort By</h3>
        <select
          value={sort}
          onChange={(e) => onSortChange(e.target.value)}
          className="w-full border border-gray-300 rounded px-2 py-1.5 text-sm"
        >
          <option value="">Featured</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
          <option value="rating_desc">Best Rating</option>
          <option value="newest">Newest</option>
        </select>
      </div>

      {/* Brand */}
      <div>
        <h3 className="font-bold text-sm text-[#0F1111] mb-2">Brand</h3>
        <div className="space-y-1.5">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="brand"
              value=""
              checked={selectedBrand === ""}
              onChange={() => onBrandChange("")}
              className="accent-[#FF9900]"
            />
            <span className="text-sm">All Brands</span>
          </label>
          {brands.map((brand) => (
            <label key={brand} className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="brand"
                value={brand}
                checked={selectedBrand === brand}
                onChange={() => onBrandChange(brand)}
                className="accent-[#FF9900]"
              />
              <span className="text-sm">{brand}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price range */}
      <div>
        <h3 className="font-bold text-sm text-[#0F1111] mb-2">Price (USD)</h3>
        <div className="flex gap-2 items-center">
          <input
            type="number"
            placeholder="Min"
            value={minPrice}
            onChange={(e) => onMinPriceChange(e.target.value)}
            className="w-full border border-gray-300 rounded px-2 py-1 text-sm"
            min={0}
          />
          <span className="text-gray-400">-</span>
          <input
            type="number"
            placeholder="Max"
            value={maxPrice}
            onChange={(e) => onMaxPriceChange(e.target.value)}
            className="w-full border border-gray-300 rounded px-2 py-1 text-sm"
            min={0}
          />
        </div>
      </div>

      {/* Rating */}
      <div>
        <h3 className="font-bold text-sm text-[#0F1111] mb-2">Min Rating</h3>
        <div className="space-y-1">
          {["", "4", "3", "2"].map((val) => (
            <label key={val} className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="rating"
                value={val}
                checked={minRating === val}
                onChange={() => onMinRatingChange(val)}
                className="accent-[#FF9900]"
              />
              <span className="text-sm text-[#FF9900]">
                {val ? `${"★".repeat(Number(val))} & up` : "All Ratings"}
              </span>
            </label>
          ))}
        </div>
      </div>
    </aside>
  );
}
