import { useState } from "react";
import { useLocation } from "wouter";

const CATEGORIES = [
  { label: "All", value: "" },
  { label: "Mobiles", value: "mobiles" },
  { label: "Laptops", value: "laptops" },
  { label: "Smartwatches", value: "watches" },
  { label: "Tablets", value: "tablets" },
  { label: "Accessories", value: "accessories" },
];

export function Navbar() {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [, navigate] = useLocation();

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    if (query.trim()) {
      const params = new URLSearchParams({ q: query.trim() });
      if (selectedCategory) params.set("category", selectedCategory);
      navigate(`/search?${params.toString()}`);
    }
  }

  return (
    <header>
      {/* Main navbar */}
      <nav className="bg-[#131921] text-white">
        <div className="max-w-[1500px] mx-auto px-4 py-2 flex items-center gap-3">
          {/* Logo */}
          <a href="/" className="flex-shrink-0 flex items-center gap-1 border-2 border-transparent hover:border-white rounded px-1 py-0.5">
            <span className="text-[#FF9900] font-extrabold text-lg leading-none tracking-tight">Electro</span>
            <span className="text-white font-bold text-lg leading-none">Compare</span>
          </a>

          {/* Search bar */}
          <form onSubmit={handleSearch} className="flex-1 flex max-w-3xl">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="bg-[#f3f3f3] text-[#131921] text-xs border-none rounded-l px-2 py-0 h-10 border-r border-gray-300 cursor-pointer"
            >
              {CATEGORIES.map((c) => (
                <option key={c.value} value={c.value}>{c.label}</option>
              ))}
            </select>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search for electronics..."
              className="flex-1 bg-white text-[#131921] text-sm px-3 h-10 outline-none border-none"
            />
            <button
              type="submit"
              className="bg-[#FF9900] hover:bg-[#e88a00] text-black rounded-r px-4 h-10 flex items-center justify-center transition-colors"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
              </svg>
            </button>
          </form>

          {/* Right side */}
          <div className="flex items-center gap-1 flex-shrink-0">
            <div className="border-2 border-transparent rounded px-2 py-1 text-xs leading-tight">
              <div className="text-[10px] text-gray-300">Electronics</div>
              <div className="font-bold text-sm">Affiliate Store</div>
            </div>
          </div>
        </div>
      </nav>

      {/* Category strip */}
      <div className="bg-[#232f3e] text-white">
        <div className="max-w-[1500px] mx-auto px-4">
          <div className="flex overflow-x-auto scrollbar-none">
            {[
              { label: "All Deals", href: "/" },
              { label: "Mobiles", href: "/category/mobiles" },
              { label: "Laptops", href: "/category/laptops" },
              { label: "Smartwatches", href: "/category/watches" },
              { label: "Tablets", href: "/category/tablets" },
              { label: "Accessories", href: "/category/accessories" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="flex-shrink-0 text-sm px-3 py-2 hover:bg-white/10 border-2 border-transparent hover:border-white rounded mx-0.5 whitespace-nowrap transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
