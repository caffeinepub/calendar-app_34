import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  LogIn,
  LogOut,
  Menu,
  Search,
  ShoppingCart,
  User,
  X,
} from "lucide-react";
import { useState } from "react";
import { useCart } from "../hooks/useCart";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

const NAV_LINKS = [
  { label: "Home", path: "/" as const },
  { label: "Products", path: "/products" as const },
  { label: "Orders", path: "/orders" as const },
];

function ApnaDukaanLogo() {
  return (
    <div
      className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
      style={{
        background:
          "linear-gradient(135deg, #1a237e 0%, #6a1b9a 60%, #ad1457 100%)",
        boxShadow: "0 2px 8px rgba(106,27,154,0.35)",
      }}
    >
      <span
        style={{
          color: "#fff",
          fontWeight: 800,
          fontSize: "15px",
          letterSpacing: "0.5px",
          fontFamily: "'Segoe UI', Arial, sans-serif",
          textShadow: "0 1px 3px rgba(0,0,0,0.3)",
        }}
      >
        AP
      </span>
    </div>
  );
}

export default function Navbar() {
  const { cartCount } = useCart();
  const { identity, login, clear, isLoggingIn } = useInternetIdentity();
  const routerState = useRouterState();
  const pathname = routerState.location.pathname;
  const [mobileOpen, setMobileOpen] = useState(false);
  const [localSearch, setLocalSearch] = useState("");

  const isActive = (path: string) => pathname === path;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = `/products?q=${encodeURIComponent(localSearch)}`;
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-border shadow-xs">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center gap-4">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 shrink-0"
          data-ocid="navbar.link"
        >
          <ApnaDukaanLogo />
          <span
            className="font-display font-bold text-xl hidden sm:block"
            style={{
              background: "linear-gradient(135deg, #1a237e, #6a1b9a)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Apna Dukaan
          </span>
        </Link>

        {/* Nav links - desktop */}
        <div className="hidden md:flex items-center gap-1 mx-auto">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              data-ocid="navbar.link"
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive(link.path)
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Search - desktop */}
        <form
          onSubmit={handleSearch}
          className="hidden lg:flex flex-1 max-w-xs"
        >
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search products..."
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              className="pl-9 h-9 text-sm"
              data-ocid="navbar.search_input"
            />
          </div>
        </form>

        {/* Right icons */}
        <div className="flex items-center gap-2 ml-auto md:ml-0">
          <Link to="/profile" data-ocid="navbar.link">
            <Button variant="ghost" size="icon" className="h-9 w-9">
              <User className="h-5 w-5" />
            </Button>
          </Link>

          <Link to="/cart" data-ocid="navbar.link">
            <Button
              variant="ghost"
              size="icon"
              className="h-9 w-9 relative"
              data-ocid="cart.button"
            >
              <ShoppingCart className="h-5 w-5" />
              {cartCount > 0 && (
                <Badge className="absolute -top-1 -right-1 h-5 w-5 p-0 flex items-center justify-center text-xs bg-accent text-accent-foreground">
                  {cartCount}
                </Badge>
              )}
            </Button>
          </Link>

          {identity ? (
            <Button
              variant="outline"
              size="sm"
              onClick={clear}
              className="hidden sm:flex gap-1.5 text-sm"
              data-ocid="navbar.button"
            >
              <LogOut className="h-4 w-4" /> Logout
            </Button>
          ) : (
            <Button
              size="sm"
              onClick={login}
              disabled={isLoggingIn}
              className="hidden sm:flex gap-1.5 text-sm bg-primary text-primary-foreground hover:bg-primary/90"
              data-ocid="navbar.button"
            >
              <LogIn className="h-4 w-4" />
              {isLoggingIn ? "Logging in..." : "Login"}
            </Button>
          )}

          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden h-9 w-9"
                data-ocid="navbar.button"
              >
                {mobileOpen ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-64 bg-white">
              <div className="flex flex-col gap-1 pt-4">
                <div className="flex items-center gap-2 mb-4 px-3">
                  <ApnaDukaanLogo />
                  <span
                    className="font-display font-bold text-lg"
                    style={{
                      background: "linear-gradient(135deg, #1a237e, #6a1b9a)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                    }}
                  >
                    Apna Dukaan
                  </span>
                </div>
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setMobileOpen(false)}
                    data-ocid="navbar.link"
                    className={`px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
                      isActive(link.path)
                        ? "bg-primary/10 text-primary"
                        : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
                <div className="mt-4 px-3">
                  {identity ? (
                    <Button
                      variant="outline"
                      className="w-full gap-2"
                      onClick={() => {
                        clear();
                        setMobileOpen(false);
                      }}
                      data-ocid="navbar.button"
                    >
                      <LogOut className="h-4 w-4" /> Logout
                    </Button>
                  ) : (
                    <Button
                      className="w-full gap-2 bg-primary text-primary-foreground"
                      onClick={() => {
                        login();
                        setMobileOpen(false);
                      }}
                      data-ocid="navbar.button"
                    >
                      <LogIn className="h-4 w-4" /> Login
                    </Button>
                  )}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}
