import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { Heart, ShoppingCart, Star } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useCart } from "../hooks/useCart";
import type { DisplayProduct } from "../types/shop";
import { formatPrice } from "../types/shop";

interface ProductCardProps {
  product: DisplayProduct;
  index?: number;
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`h-3.5 w-3.5 ${
            star <= Math.round(rating)
              ? "fill-amber-400 text-amber-400"
              : "text-gray-200"
          }`}
        />
      ))}
      <span className="text-xs text-muted-foreground ml-1">
        {rating.toFixed(1)}
      </span>
    </div>
  );
}

export default function ProductCard({ product, index = 1 }: ProductCardProps) {
  const [wishlisted, setWishlisted] = useState(false);
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product);
    toast.success(`${product.name} added to cart!`);
  };

  const isOutOfStock = product.stock === 0n;

  return (
    <div
      className="group relative bg-card rounded-[10px] shadow-card hover:shadow-card-hover transition-all duration-300 flex flex-col overflow-hidden"
      data-ocid={`products.item.${index}`}
    >
      <button
        type="button"
        onClick={() => setWishlisted((v) => !v)}
        className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-xs hover:scale-110 transition-transform"
        aria-label="Toggle wishlist"
        data-ocid={`products.toggle.${index}`}
      >
        <Heart
          className={`h-4 w-4 transition-colors ${
            wishlisted ? "fill-red-500 text-red-500" : "text-muted-foreground"
          }`}
        />
      </button>

      <Link
        to="/products/$id"
        params={{ id: product.id.toString() }}
        className="block overflow-hidden aspect-square"
      >
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
      </Link>

      <div className="p-4 flex flex-col gap-2 flex-1">
        <Badge variant="secondary" className="self-start text-xs font-medium">
          {product.category}
        </Badge>

        <Link to="/products/$id" params={{ id: product.id.toString() }}>
          <h3 className="font-semibold text-foreground leading-snug line-clamp-2 hover:text-primary transition-colors">
            {product.name}
          </h3>
        </Link>

        <StarRating rating={product.rating} />

        <div className="flex items-center justify-between mt-auto pt-2">
          <span className="font-bold text-lg text-foreground price-display">
            {formatPrice(product.price)}
          </span>
          {isOutOfStock && (
            <Badge variant="destructive" className="text-xs">
              Out of Stock
            </Badge>
          )}
        </div>

        <Button
          onClick={handleAddToCart}
          disabled={isOutOfStock}
          className="w-full gap-2 bg-primary text-primary-foreground hover:bg-primary/90 mt-1"
          size="sm"
          data-ocid={`products.button.${index}`}
        >
          <ShoppingCart className="h-4 w-4" />
          Add to Cart
        </Button>
      </div>
    </div>
  );
}
