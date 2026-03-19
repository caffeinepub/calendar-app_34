import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export interface CartItem {
    productId: bigint;
    quantity: bigint;
}
export interface Order {
    id: bigint;
    status: OrderStatus;
    total: bigint;
    user: Principal;
    timestamp: bigint;
    shippingAddress: string;
    items: Array<CartItem>;
}
export interface UserProfile {
    name: string;
    role: UserRole;
    shippingAddress: string;
}
export interface Product {
    id: bigint;
    name: string;
    description: string;
    stock: bigint;
    category: Category;
    rating: number;
    image: ExternalBlob;
    price: bigint;
}
export enum Category {
    HomeKitchen = "HomeKitchen",
    Books = "Books",
    Beauty = "Beauty",
    Electronics = "Electronics",
    Clothing = "Clothing",
    Sports = "Sports"
}
export enum OrderStatus {
    Delivered = "Delivered",
    Shipped = "Shipped",
    Pending = "Pending"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addProduct(name: string, description: string, price: bigint, category: Category, image: ExternalBlob, stock: bigint, rating: number): Promise<bigint>;
    addToCart(productId: bigint, quantity: bigint): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    getAllProducts(): Promise<Array<Product>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getCart(): Promise<Array<CartItem>>;
    getProduct(id: bigint): Promise<Product>;
    getProductsByCategory(category: Category): Promise<Array<Product>>;
    getUserOrders(): Promise<Array<Order>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    placeOrder(): Promise<bigint>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    updateOrderStatus(user: Principal, orderId: bigint, status: OrderStatus): Promise<void>;
}
