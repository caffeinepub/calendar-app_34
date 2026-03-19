import { Link } from "@tanstack/react-router";
import { Heart, ShoppingBag } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();
  const hostname = encodeURIComponent(window.location.hostname);

  return (
    <footer className="bg-navy text-white">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-orange flex items-center justify-center">
                <ShoppingBag className="h-4 w-4 text-white" />
              </div>
              <span className="font-display font-bold text-xl">SHOPLY</span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed">
              Your premium online shopping destination. Quality products, fast
              delivery, best prices.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider text-white/80 mb-4">
              Shop
            </h4>
            <ul className="space-y-2 text-sm text-white/60">
              <li>
                <Link
                  to="/products"
                  search={{ category: undefined }}
                  className="hover:text-white transition-colors"
                >
                  All Products
                </Link>
              </li>
              <li>
                <Link
                  to="/products"
                  search={{ category: "Electronics" }}
                  className="hover:text-white transition-colors"
                >
                  Electronics
                </Link>
              </li>
              <li>
                <Link
                  to="/products"
                  search={{ category: "Clothing" }}
                  className="hover:text-white transition-colors"
                >
                  Clothing
                </Link>
              </li>
              <li>
                <Link
                  to="/products"
                  search={{ category: "Sports" }}
                  className="hover:text-white transition-colors"
                >
                  Sports
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider text-white/80 mb-4">
              Account
            </h4>
            <ul className="space-y-2 text-sm text-white/60">
              <li>
                <Link
                  to="/profile"
                  className="hover:text-white transition-colors"
                >
                  My Profile
                </Link>
              </li>
              <li>
                <Link
                  to="/orders"
                  className="hover:text-white transition-colors"
                >
                  My Orders
                </Link>
              </li>
              <li>
                <Link to="/cart" className="hover:text-white transition-colors">
                  My Cart
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider text-white/80 mb-4">
              Support
            </h4>
            <ul className="space-y-2 text-sm text-white/60">
              <li>
                <span>Free shipping on orders above ₹999</span>
              </li>
              <li>
                <span>Easy 30-day returns</span>
              </li>
              <li>
                <span>Secure payments</span>
              </li>
              <li>
                <span>24/7 customer support</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-white/50">
          <p>© {year} SHOPLY. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Built with{" "}
            <Heart className="h-3.5 w-3.5 text-orange fill-current" /> using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/70 hover:text-white transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
