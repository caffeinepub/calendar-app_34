export interface DisplayProduct {
  id: bigint;
  name: string;
  description: string;
  price: bigint;
  category: string;
  rating: number;
  imageUrl: string;
  stock: bigint;
}

export interface CartEntry {
  product: DisplayProduct;
  quantity: number;
}

export function formatPrice(paise: bigint): string {
  const rupees = Number(paise) / 100;
  return `₹${rupees.toLocaleString("en-IN")}`;
}
