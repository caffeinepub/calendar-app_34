import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { ArrowRight, RotateCcw, Shield, Tag, Truck } from "lucide-react";
import { motion } from "motion/react";
import ProductCard from "../components/ProductCard";
import { useProducts } from "../hooks/useProducts";

const CATEGORIES = [
  { label: "Electronics", emoji: "📱", color: "bg-blue-50 text-blue-700" },
  { label: "Clothing", emoji: "👗", color: "bg-pink-50 text-pink-700" },
  { label: "Sports", emoji: "⚽", color: "bg-green-50 text-green-700" },
  { label: "HomeKitchen", emoji: "🏠", color: "bg-amber-50 text-amber-700" },
  { label: "Beauty", emoji: "💄", color: "bg-purple-50 text-purple-700" },
  { label: "Books", emoji: "📚", color: "bg-teal-50 text-teal-700" },
];

const FEATURES = [
  { icon: Truck, title: "Free Delivery", desc: "On orders above ₹999" },
  { icon: RotateCcw, title: "Easy Returns", desc: "30-day return policy" },
  { icon: Shield, title: "Secure Payment", desc: "100% safe transactions" },
  { icon: Tag, title: "Best Prices", desc: "Guaranteed lowest prices" },
];

export default function HomePage() {
  const { data: products = [] } = useProducts();
  const featured = products.slice(0, 8);

  return (
    <div className="min-h-screen">
      {/* Announcement Bar */}
      <div className="bg-navy text-white text-center py-2 px-4 text-sm font-medium">
        🎉 Free Shipping on orders above ₹999 &nbsp;|&nbsp; Use code{" "}
        <span className="font-bold text-orange">SHOPLY20</span> for 20% off!
      </div>

      {/* Hero */}
      <section
        className="relative overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.20 0.046 248) 0%, oklch(0.28 0.04 248) 50%, oklch(0.52 0.10 42) 100%)",
        }}
      >
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-10 w-96 h-96 rounded-full bg-white/20 blur-3xl" />
          <div className="absolute bottom-0 left-20 w-64 h-64 rounded-full bg-orange/30 blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 py-20 md:py-28 flex flex-col md:flex-row items-center gap-10">
          <motion.div
            className="flex-1 text-center md:text-left"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-orange font-semibold text-sm uppercase tracking-widest mb-3">
              New Season Arrivals
            </p>
            <h1 className="font-display font-bold text-4xl md:text-6xl text-white leading-tight mb-6">
              Shop the Best
              <br />
              <span className="text-orange">Products Online</span>
            </h1>
            <p className="text-white/70 text-lg mb-8 max-w-md">
              Discover thousands of products across electronics, fashion, sports
              and more — at unbeatable prices.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Link to="/products" search={{ category: undefined }}>
                <Button
                  size="lg"
                  className="bg-orange text-white hover:bg-orange-dark gap-2 text-base px-8"
                  data-ocid="hero.primary_button"
                >
                  Shop Now <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
              <Link to="/products" search={{ category: undefined }}>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white/30 text-white hover:bg-white/10 text-base px-8"
                  data-ocid="hero.secondary_button"
                >
                  Browse Categories
                </Button>
              </Link>
            </div>
          </motion.div>

          <motion.div
            className="flex-1 hidden md:grid grid-cols-2 gap-4 max-w-xs"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            {[11, 12, 13, 14].map((n) => (
              <div
                key={n}
                className="aspect-square rounded-2xl overflow-hidden shadow-xl"
              >
                <img
                  src={`https://picsum.photos/200/200?random=${n}`}
                  alt="Product"
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Strip */}
      <section className="bg-secondary border-y border-border">
        <div className="max-w-7xl mx-auto px-6 py-6 grid grid-cols-2 md:grid-cols-4 gap-6">
          {FEATURES.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <Icon className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-semibold text-sm text-foreground">{title}</p>
                <p className="text-xs text-muted-foreground">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-6 py-14">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-orange font-semibold text-sm uppercase tracking-wider mb-1">
              Browse
            </p>
            <h2 className="font-display font-bold text-3xl text-foreground">
              Shop by Category
            </h2>
          </div>
          <Link
            to="/products"
            search={{ category: undefined }}
            className="text-sm text-primary font-medium hover:underline flex items-center gap-1"
            data-ocid="categories.link"
          >
            View all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {CATEGORIES.map((cat, i) => (
            <motion.div
              key={cat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07, duration: 0.4 }}
            >
              <Link
                to="/products"
                search={{ category: cat.label }}
                data-ocid={`categories.item.${i + 1}`}
                className={`flex flex-col items-center gap-3 p-5 rounded-2xl ${cat.color} hover:scale-105 transition-transform cursor-pointer`}
              >
                <span className="text-3xl">{cat.emoji}</span>
                <span className="text-sm font-semibold text-center">
                  {cat.label === "HomeKitchen" ? "Home & Kitchen" : cat.label}
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-secondary/50 py-14">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="text-orange font-semibold text-sm uppercase tracking-wider mb-1">
                Curated Picks
              </p>
              <h2 className="font-display font-bold text-3xl text-foreground">
                Featured Products
              </h2>
            </div>
            <Link
              to="/products"
              search={{ category: undefined }}
              className="text-sm text-primary font-medium hover:underline flex items-center gap-1"
              data-ocid="featured.link"
            >
              View all <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.map((product, i) => (
              <motion.div
                key={product.id.toString()}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08, duration: 0.4 }}
              >
                <ProductCard product={product} index={i + 1} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section
        className="py-16 px-6 text-center"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.57 0.155 42) 0%, oklch(0.50 0.16 42) 100%)",
        }}
      >
        <h2 className="font-display font-bold text-3xl md:text-4xl text-white mb-4">
          Ready to Start Shopping?
        </h2>
        <p className="text-white/80 mb-8 text-lg">
          Join thousands of happy customers. New deals every day!
        </p>
        <Link to="/products" search={{ category: undefined }}>
          <Button
            size="lg"
            className="bg-white text-orange hover:bg-white/90 font-semibold text-base px-10"
            data-ocid="cta.primary_button"
          >
            Shop All Products
          </Button>
        </Link>
      </section>
    </div>
  );
}
