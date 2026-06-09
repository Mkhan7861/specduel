import { useLocation } from "wouter";
import { useCompare } from "@/context/CompareContext";

export function CompareBar() {
  const { compareItems, removeFromCompare, clearCompare } = useCompare();
  const [, navigate] = useLocation();

  if (compareItems.length === 0) return null;

  const ids = compareItems.map((p) => p.id).join(",");

  return (
    <div className="compare-bar px-4 py-3">
      <div className="max-w-7xl mx-auto flex items-center gap-4">
        <div className="flex-1 flex items-center gap-3 overflow-x-auto">
          <span className="text-sm font-medium text-[#FF9900] whitespace-nowrap">
            Compare ({compareItems.length}/4):
          </span>
          <div className="flex gap-2">
            {compareItems.map((item) => (
              <div key={item.id} className="relative flex-shrink-0">
                <div className="w-12 h-12 rounded bg-white/10 border border-white/20 overflow-hidden">
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    className="w-full h-full object-contain"
                    onError={(e) => { (e.target as HTMLImageElement).src = `https://placehold.co/48x48/333/ccc?text=?`; }}
                  />
                </div>
                <button
                  onClick={() => removeFromCompare(item.id)}
                  className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white rounded-full text-[10px] leading-none flex items-center justify-center hover:bg-red-600"
                  title="Remove"
                >
                  x
                </button>
              </div>
            ))}
            {Array.from({ length: 4 - compareItems.length }).map((_, i) => (
              <div key={i} className="w-12 h-12 rounded border border-white/20 border-dashed flex items-center justify-center text-white/30 text-xs flex-shrink-0">
                +
              </div>
            ))}
          </div>
        </div>

        <div className="flex gap-2 flex-shrink-0">
          <button
            onClick={clearCompare}
            className="text-sm px-3 py-1.5 rounded border border-white/30 text-white/70 hover:text-white hover:border-white/60 transition-colors"
          >
            Clear All
          </button>
          <button
            onClick={() => navigate(`/compare?ids=${ids}`)}
            disabled={compareItems.length < 2}
            className={`text-sm px-4 py-1.5 rounded font-medium transition-colors ${
              compareItems.length >= 2
                ? "bg-[#FF9900] text-black hover:bg-[#e88a00]"
                : "bg-gray-600 text-gray-400 cursor-not-allowed"
            }`}
          >
            Compare Now
          </button>
        </div>
      </div>
    </div>
  );
}
