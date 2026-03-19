import {
  type ReactNode,
  createContext,
  useCallback,
  useContext,
  useState,
} from "react";
import type { CartEntry, DisplayProduct } from "../types/shop";

interface CartContextType {
  cartItems: CartEntry[];
  cartCount: number;
  addToCart: (product: DisplayProduct, quantity?: number) => void;
  removeFromCart: (productId: bigint) => void;
  updateQuantity: (productId: bigint, quantity: number) => void;
  clearCart: () => void;
  getTotal: () => bigint;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<CartEntry[]>([]);

  const addToCart = useCallback((product: DisplayProduct, quantity = 1) => {
    setCartItems((prev) => {
      const existing = prev.find((e) => e.product.id === product.id);
      if (existing) {
        return prev.map((e) =>
          e.product.id === product.id
            ? { ...e, quantity: e.quantity + quantity }
            : e,
        );
      }
      return [...prev, { product, quantity }];
    });
  }, []);

  const removeFromCart = useCallback((productId: bigint) => {
    setCartItems((prev) => prev.filter((e) => e.product.id !== productId));
  }, []);

  const updateQuantity = useCallback((productId: bigint, quantity: number) => {
    if (quantity <= 0) {
      setCartItems((prev) => prev.filter((e) => e.product.id !== productId));
    } else {
      setCartItems((prev) =>
        prev.map((e) => (e.product.id === productId ? { ...e, quantity } : e)),
      );
    }
  }, []);

  const clearCart = useCallback(() => setCartItems([]), []);

  const cartCount = cartItems.reduce((sum, e) => sum + e.quantity, 0);

  const getTotal = useCallback(() => {
    return cartItems.reduce(
      (sum, e) => sum + e.product.price * BigInt(e.quantity),
      0n,
    );
  }, [cartItems]);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartCount,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextType {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
