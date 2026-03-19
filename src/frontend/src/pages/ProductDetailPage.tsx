import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Link, useParams } from "@tanstack/react-router";
import {
  ArrowLeft,
  Heart,
  RotateCcw,
  Shield,
  ShoppingCart,
  Star,
  Truck,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useCart } from "../hooks/useCart";
import { useProduct } from "../hooks/useProducts";
import { formatPrice } from "../types/shop";

export default function ProductDetailPage() {
  const params = useParams({ from: "/products/$id" });
  const productId = params.id ? BigInt(params.id) : null;
  const { data: product, isLoading } = useProduct(productId);
  const { addToCart } = useCart();
  const [qty, setQty] = useState(1);
  const [wishlisted, setWishlisted] = useState(false);

  if (isLoading) {
    return (
      <div
        className="max-w-6xl mx-auto px-6 py-10"
        data-ocid="product.loading_state"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <Skeleton className="aspect-square rounded-2xl" />
          <div className="space-y-4">
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-6 w-1/3" />
            <Skeleton className="h-20 w-full" />
            <Skeleton className="h-12 w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div
        className="max-w-6xl mx-auto px-6 py-20 text-center"
        data-ocid="product.error_state"
      >
        <p className="text-5xl mb-4">😕</p>
        <h2 className="font-bold text-xl mb-4">Product not found</h2>
        <Link to="/products" search={{ category: undefined }}>
          <Button data-ocid="product.button">Back to Products</Button>
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, qty);
    toast.success(`${product.name} added to cart!`);
  };

  const stars = Array.from({ length: 5 }, (_, i) => i + 1);

  return (
    <div className="min-h-screen">
      <div className="max-w-6xl mx-auto px-6 py-8">
        <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
          <Link to="/" className="hover:text-foreground">
            Home
          </Link>
          <span>/</span>
          <Link
            to="/products"
            search={{ category: undefined }}
            className="hover:text-foreground"
          >
            Products
          </Link>
          <span>/</span>
          <span className="text-foreground font-medium">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="aspect-square rounded-2xl overflow-hidden bg-secondary">
              <img
                src={product.imageUrl}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            <button
              type="button"
              onClick={() => setWishlisted((v) => !v)}
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white shadow-card flex items-center justify-center hover:scale-110 transition-transform"
              data-ocid="product.toggle"
            >
              <Heart
                className={`h-5 w-5 ${wishlisted ? "fill-red-500 text-red-500" : "text-muted-foreground"}`}
              />
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col gap-4"
          >
            <Badge variant="secondary" className="self-start">
              {product.category}
            </Badge>
            <h1 className="font-display font-bold text-3xl text-foreground">
              {product.name}
            </h1>

            <div className="flex items-center gap-2">
              <div className="flex">
                {stars.map((s) => (
                  <Star
                    key={s}
                    className={`h-5 w-5 ${s <= Math.round(product.rating) ? "fill-amber-400 text-amber-400" : "text-gray-200"}`}
                  />
                ))}
              </div>
              <span className="font-semibold">{product.rating.toFixed(1)}</span>
              <span className="text-muted-foreground text-sm">
                (128 reviews)
              </span>
            </div>

            <div className="text-3xl font-bold text-foreground price-display">
              {formatPrice(product.price)}
            </div>
            <p className="text-muted-foreground leading-relaxed">
              {product.description}
            </p>

            {product.stock === 0n ? (
              <Badge variant="destructive" className="self-start">
                Out of Stock
              </Badge>
            ) : (
              <p className="text-green-600 text-sm font-medium">
                ✓ In stock ({product.stock.toString()} available)
              </p>
            )}

            <div className="flex items-center gap-4 pt-2">
              <div className="flex items-center border border-border rounded-lg overflow-hidden">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="px-3 py-2 hover:bg-secondary transition-colors font-bold"
                  data-ocid="product.button"
                >
                  −
                </button>
                <span className="px-4 py-2 font-medium border-x border-border">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setQty((q) => Math.min(Number(product.stock), q + 1))
                  }
                  className="px-3 py-2 hover:bg-secondary transition-colors font-bold"
                  data-ocid="product.button"
                >
                  +
                </button>
              </div>
              <Button
                onClick={handleAddToCart}
                disabled={product.stock === 0n}
                className="flex-1 gap-2 bg-primary text-primary-foreground hover:bg-primary/90 h-11"
                data-ocid="product.primary_button"
              >
                <ShoppingCart className="h-5 w-5" />
                Add to Cart
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-border">
              {(
                [
                  { icon: Truck, text: "Free Delivery" },
                  { icon: RotateCcw, text: "Easy Returns" },
                  { icon: Shield, text: "Secure Payment" },
                ] as const
              ).map(({ icon: Icon, text }) => (
                <div
                  key={text}
                  className="flex flex-col items-center gap-1.5 p-3 rounded-xl bg-secondary text-center"
                >
                  <Icon className="h-5 w-5 text-primary" />
                  <span className="text-xs font-medium">{text}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <Link
          to="/products"
          search={{ category: undefined }}
          className="inline-flex items-center gap-2 mt-10 text-sm text-muted-foreground hover:text-foreground transition-colors"
          data-ocid="product.link"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Products
        </Link>
      </div>
    </div>
  );
}
