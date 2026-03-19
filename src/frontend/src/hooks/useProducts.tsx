import { useQuery } from "@tanstack/react-query";
import type { Product } from "../backend";
import { MOCK_PRODUCTS } from "../data/mockProducts";
import type { DisplayProduct } from "../types/shop";
import { useActor } from "./useActor";

function toDisplayProduct(p: Product): DisplayProduct {
  return {
    id: p.id,
    name: p.name,
    description: p.description,
    price: p.price,
    category: p.category as string,
    rating: p.rating,
    imageUrl: p.image.getDirectURL(),
    stock: p.stock,
  };
}

export function useProducts() {
  const { actor, isFetching } = useActor();

  return useQuery<DisplayProduct[]>({
    queryKey: ["products"],
    queryFn: async () => {
      if (!actor) return MOCK_PRODUCTS;
      try {
        const products = await actor.getAllProducts();
        return products.length > 0
          ? products.map(toDisplayProduct)
          : MOCK_PRODUCTS;
      } catch {
        return MOCK_PRODUCTS;
      }
    },
    enabled: !isFetching,
    placeholderData: MOCK_PRODUCTS,
    staleTime: 30_000,
  });
}

export function useProduct(id: bigint | null) {
  const { actor, isFetching } = useActor();

  return useQuery<DisplayProduct | null>({
    queryKey: ["product", id?.toString()],
    queryFn: async () => {
      if (!id) return null;
      if (!actor) {
        return MOCK_PRODUCTS.find((p) => p.id === id) ?? null;
      }
      try {
        const p = await actor.getProduct(id);
        return toDisplayProduct(p);
      } catch {
        return MOCK_PRODUCTS.find((p) => p.id === id) ?? null;
      }
    },
    enabled: id !== null && !isFetching,
  });
}
