import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { CheckCircle, Clock, Package, Truck } from "lucide-react";
import { motion } from "motion/react";
import type { Order } from "../backend";
import { OrderStatus } from "../backend";
import { useActor } from "../hooks/useActor";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { formatPrice } from "../types/shop";

function StatusBadge({ status }: { status: OrderStatus }) {
  const config = {
    [OrderStatus.Pending]: {
      label: "Pending",
      cls: "bg-amber-100 text-amber-800",
      icon: Clock,
    },
    [OrderStatus.Shipped]: {
      label: "Shipped",
      cls: "bg-blue-100 text-blue-800",
      icon: Truck,
    },
    [OrderStatus.Delivered]: {
      label: "Delivered",
      cls: "bg-green-100 text-green-800",
      icon: CheckCircle,
    },
  };
  const { label, cls, icon: Icon } = config[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${cls}`}
    >
      <Icon className="h-3 w-3" />
      {label}
    </span>
  );
}

export default function OrdersPage() {
  const { actor, isFetching } = useActor();
  const { identity } = useInternetIdentity();

  const { data: orders = [], isLoading } = useQuery<Order[]>({
    queryKey: ["orders"],
    queryFn: async () => {
      if (!actor) return [];
      try {
        return await actor.getUserOrders();
      } catch {
        return [];
      }
    },
    enabled: !!actor && !isFetching,
  });

  if (!identity) {
    return (
      <div
        className="min-h-screen flex flex-col items-center justify-center px-6 py-20"
        data-ocid="orders.empty_state"
      >
        <Package className="h-16 w-16 text-muted-foreground mb-4" />
        <h2 className="font-display font-bold text-2xl mb-2">
          Login to view orders
        </h2>
        <p className="text-muted-foreground mb-8">
          You need to be logged in to see your orders.
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <div className="bg-navy text-white py-10 px-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-display font-bold text-3xl">My Orders</h1>
          <p className="text-white/60 mt-1">Track your order history</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-8">
        {isLoading ? (
          <div className="space-y-4" data-ocid="orders.loading_state">
            {["o1", "o2", "o3"].map((k) => (
              <div
                key={k}
                className="rounded-xl border border-border p-5 space-y-3"
              >
                <Skeleton className="h-5 w-1/4" />
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="h-4 w-1/3" />
              </div>
            ))}
          </div>
        ) : orders.length === 0 ? (
          <div className="text-center py-20" data-ocid="orders.empty_state">
            <Package className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="font-semibold text-xl mb-2">No orders yet</h3>
            <p className="text-muted-foreground mb-6">
              Start shopping to see your orders here!
            </p>
            <Link to="/products" search={{ category: undefined }}>
              <Button
                className="bg-primary text-primary-foreground"
                data-ocid="orders.primary_button"
              >
                Browse Products
              </Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order, i) => (
              <motion.div
                key={order.id.toString()}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
                className="bg-card rounded-xl shadow-card p-5 border border-border"
                data-ocid={`orders.item.${i + 1}`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="font-semibold">
                        Order #{order.id.toString()}
                      </h3>
                      <StatusBadge status={order.status} />
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {order.items.length} item
                      {order.items.length !== 1 ? "s" : ""} &bull; Placed{" "}
                      {new Date(
                        Number(order.timestamp) / 1_000_000,
                      ).toLocaleDateString("en-IN", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </p>
                    {order.shippingAddress && (
                      <p className="text-sm text-muted-foreground mt-1">
                        📍 {order.shippingAddress}
                      </p>
                    )}
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-bold price-display">
                      {formatPrice(order.total)}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
