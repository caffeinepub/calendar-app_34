import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { toast } from "sonner";
import { useActor } from "../hooks/useActor";
import { useCart } from "../hooks/useCart";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { formatPrice } from "../types/shop";

export default function CartPage() {
  const { cartItems, removeFromCart, updateQuantity, clearCart, getTotal } =
    useCart();
  const { actor } = useActor();
  const { identity } = useInternetIdentity();
  const navigate = useNavigate();

  const total = getTotal();
  const shipping = total >= 99900n ? 0n : 9900n;
  const grandTotal = total + shipping;

  const handleCheckout = async () => {
    if (!identity) {
      toast.error("Please login to place an order");
      return;
    }
    if (!actor) {
      toast.error("Service unavailable. Please try again.");
      return;
    }
    try {
      for (const item of cartItems) {
        await actor.addToCart(item.product.id, BigInt(item.quantity));
      }
      const orderId = await actor.placeOrder();
      clearCart();
      toast.success(`Order #${orderId.toString()} placed successfully!`);
      navigate({ to: "/orders" });
    } catch (err) {
      toast.error("Failed to place order. Please try again.");
      console.error(err);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div
        className="min-h-screen flex flex-col items-center justify-center px-6 py-20"
        data-ocid="cart.empty_state"
      >
        <ShoppingBag className="h-16 w-16 text-muted-foreground mb-4" />
        <h2 className="font-display font-bold text-2xl mb-2">
          Your cart is empty
        </h2>
        <p className="text-muted-foreground mb-8">
          Looks like you haven't added anything yet.
        </p>
        <Link to="/products" search={{ category: undefined }}>
          <Button
            className="bg-primary text-primary-foreground"
            data-ocid="cart.primary_button"
          >
            Start Shopping
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <div className="bg-navy text-white py-10 px-6">
        <div className="max-w-5xl mx-auto">
          <h1 className="font-display font-bold text-3xl">Shopping Cart</h1>
          <p className="text-white/60 mt-1">
            {cartItems.length} item{cartItems.length !== 1 ? "s" : ""}
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="flex-1 space-y-4">
            <AnimatePresence>
              {cartItems.map((entry, i) => (
                <motion.div
                  key={entry.product.id.toString()}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  transition={{ delay: i * 0.05 }}
                  className="flex gap-4 bg-card rounded-xl p-4 shadow-card"
                  data-ocid={`cart.item.${i + 1}`}
                >
                  <img
                    src={entry.product.imageUrl}
                    alt={entry.product.name}
                    className="w-20 h-20 rounded-lg object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-foreground truncate">
                      {entry.product.name}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {entry.product.category}
                    </p>
                    <p className="font-bold mt-1 price-display">
                      {formatPrice(entry.product.price)}
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-3 shrink-0">
                    <button
                      type="button"
                      onClick={() => removeFromCart(entry.product.id)}
                      className="text-muted-foreground hover:text-destructive transition-colors"
                      data-ocid={`cart.delete_button.${i + 1}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                    <div className="flex items-center border border-border rounded-lg">
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(entry.product.id, entry.quantity - 1)
                        }
                        className="px-2 py-1 hover:bg-secondary transition-colors"
                        data-ocid={`cart.button.${i + 1}`}
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="px-3 py-1 text-sm font-medium border-x border-border">
                        {entry.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(entry.product.id, entry.quantity + 1)
                        }
                        className="px-2 py-1 hover:bg-secondary transition-colors"
                        data-ocid={`cart.button.${i + 1}`}
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <p className="text-sm font-semibold price-display">
                      {formatPrice(
                        entry.product.price * BigInt(entry.quantity),
                      )}
                    </p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            <Link
              to="/products"
              search={{ category: undefined }}
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
              data-ocid="cart.link"
            >
              <ArrowLeft className="h-4 w-4" /> Continue Shopping
            </Link>
          </div>

          <div className="lg:w-80">
            <div className="bg-card rounded-xl shadow-card p-6 sticky top-20">
              <h2 className="font-display font-bold text-lg mb-4">
                Order Summary
              </h2>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-medium price-display">
                    {formatPrice(total)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Shipping</span>
                  <span
                    className={`font-medium ${shipping === 0n ? "text-green-600" : ""}`}
                  >
                    {shipping === 0n ? "FREE" : formatPrice(shipping)}
                  </span>
                </div>
                {shipping > 0n && (
                  <p className="text-xs text-muted-foreground bg-secondary rounded p-2">
                    Add {formatPrice(99900n - total)} more for free shipping
                  </p>
                )}
                <Separator />
                <div className="flex justify-between font-bold text-base">
                  <span>Total</span>
                  <span className="price-display">
                    {formatPrice(grandTotal)}
                  </span>
                </div>
              </div>
              <Button
                onClick={handleCheckout}
                className="w-full mt-6 bg-primary text-primary-foreground hover:bg-primary/90 h-11"
                data-ocid="cart.submit_button"
              >
                {identity ? "Place Order" : "Login to Checkout"}
              </Button>
              {!identity && (
                <p className="text-xs text-muted-foreground text-center mt-2">
                  Login required to place orders
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
