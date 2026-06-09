import { Link } from "wouter";
import { useCompare } from "@/context/CompareContext";
import { StarRating } from "./StarRating";
import { toast } from "sonner";

interface Product {
  id: number;
  name: string;
  category: string;
  brand: string;
  price: number;
  imageUrl: string;
  rating: number;
  reviewCount: number;
  amazonLink: string;
  aliexpressLink?: string | null;
  badge?: string | null;
  isFeatured: boolean;
}

interface ProductCardProps {
  product: Product;
}

const BADGE_COLORS: Record<string, string> = {
  "Best Seller": "bg-[#FF9900] text-black",
  "Hot Deal": "bg-red-600 text-white",
  "New": "bg-green-600 text-white",
};

export function ProductCard({ product }: ProductCardProps) {
  const { addToCompare, isInCompare } = useCompare();
  const inCompare = isInCompare(product.id);

  function handleAddToCompare(e: React.MouseEvent) {
    e.preventDefault();
    const result = addToCompare({
      id: product.id,
      name: product.name,
      imageUrl: product.imageUrl,
      category: product.category,
    });
    if (result.success) {
      toast.success(result.message);
    } else {
      toast.error(result.message);
    }
  }

  const pkrPrice = (product.price * 278).toLocaleString("en-PK");

  return (
    <div className="bg-white rounded border border-gray-200 hover:border-gray-400 hover:shadow-md transition-all duration-150 flex flex-col group relative">
      {product.badge && (
        <span className={`absolute top-2 left-2 z-10 text-[10px] font-bold px-1.5 py-0.5 rounded ${BADGE_COLORS[product.badge] ?? "bg-gray-700 text-white"}`}>
          {product.badge}
        </span>
      )}

      <Link href={`/product/${product.id}`} className="flex-1 flex flex-col p-3">
        <div className="relative bg-gray-50 rounded mb-2 overflow-hidden" style={{ aspectRatio: "1/1" }}>
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-200"
            loading="lazy"
            onError={(e) => { (e.target as HTMLImageElement).src = `https://placehold.co/300x300/f5f5f5/999?text=${encodeURIComponent(product.brand)}`; }}
          />
        </div>

        <div className="flex-1 flex flex-col gap-1">
          <h3 className="text-sm text-[#0F1111] leading-snug line-clamp-2 group-hover:text-[#c7511f] transition-colors">
            {product.name}
          </h3>
          <span className="text-xs text-muted-foreground">{product.brand}</span>
          <StarRating rating={product.rating} reviewCount={product.reviewCount} />
          <div className="mt-1">
            <span className="text-lg font-bold text-[#0F1111]">${product.price.toLocaleString()}</span>
            <div className="text-xs text-muted-foreground">PKR {pkrPrice}</div>
          </div>
        </div>
      </Link>

      <div className="px-3 pb-3 flex flex-col gap-1.5">
        <a
          href={product.amazonLink}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full text-center text-sm font-medium py-1.5 rounded bg-[#FF9900] hover:bg-[#e88a00] text-black transition-colors"
          onClick={(e) => e.stopPropagation()}
        >
          View on Amazon
        </a>
        {product.aliexpressLink && (
          <a
            href={product.aliexpressLink}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full text-center text-sm font-medium py-1.5 rounded bg-[#E62E04] hover:bg-[#c52503] text-white transition-colors"
            onClick={(e) => e.stopPropagation()}
          >
            View on AliExpress
          </a>
        )}
        <button
          onClick={handleAddToCompare}
          disabled={inCompare}
          className={`w-full text-sm py-1.5 rounded border transition-colors ${
            inCompare
              ? "border-blue-500 bg-blue-50 text-blue-600 cursor-default"
              : "border-gray-300 hover:border-blue-400 hover:bg-blue-50 text-gray-700 hover:text-blue-600"
          }`}
        >
          {inCompare ? "Added to Compare" : "+ Add to Compare"}
        </button>
      </div>
    </div>
  );
}
