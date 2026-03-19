import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Package, Plus } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Category, ExternalBlob } from "../backend";
import { useActor } from "../hooks/useActor";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

const CATEGORY_OPTIONS = [
  { value: Category.Electronics, label: "Electronics" },
  { value: Category.Clothing, label: "Clothing" },
  { value: Category.Sports, label: "Sports" },
  { value: Category.HomeKitchen, label: "Home & Kitchen" },
  { value: Category.Beauty, label: "Beauty" },
  { value: Category.Books, label: "Books" },
];

export default function AdminPage() {
  const { actor, isFetching } = useActor();
  const { identity } = useInternetIdentity();
  const [isAdmin, setIsAdmin] = useState(false);
  const [checkingAdmin, setCheckingAdmin] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    category: Category.Electronics,
    imageUrl: "",
    stock: "",
    rating: "4.0",
  });

  useEffect(() => {
    if (!actor || isFetching) return;
    actor
      .isCallerAdmin()
      .then((v) => {
        setIsAdmin(v);
        setCheckingAdmin(false);
      })
      .catch(() => setCheckingAdmin(false));
  }, [actor, isFetching]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!actor || !identity) return;
    setIsSaving(true);
    try {
      const image = ExternalBlob.fromURL(
        form.imageUrl || "https://picsum.photos/300/300?random=99",
      );
      await actor.addProduct(
        form.name,
        form.description,
        BigInt(Math.round(Number.parseFloat(form.price) * 100)),
        form.category,
        image,
        BigInt(Number.parseInt(form.stock, 10)),
        Number.parseFloat(form.rating),
      );
      toast.success("Product added successfully!");
      setForm({
        name: "",
        description: "",
        price: "",
        category: Category.Electronics,
        imageUrl: "",
        stock: "",
        rating: "4.0",
      });
    } catch (err) {
      toast.error("Failed to add product");
      console.error(err);
    } finally {
      setIsSaving(false);
    }
  };

  if (!identity) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6">
        <div className="text-center">
          <Package className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
          <h2 className="font-bold text-xl mb-2">Admin Login Required</h2>
          <p className="text-muted-foreground">
            Please login with an admin account.
          </p>
        </div>
      </div>
    );
  }

  if (checkingAdmin) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        data-ocid="admin.loading_state"
      >
        <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6">
        <div className="text-center" data-ocid="admin.error_state">
          <h2 className="font-bold text-xl mb-2">Access Denied</h2>
          <p className="text-muted-foreground">
            You don't have admin privileges.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <div className="bg-navy text-white py-10 px-6">
        <div className="max-w-2xl mx-auto">
          <h1 className="font-display font-bold text-3xl">Admin Panel</h1>
          <p className="text-white/60 mt-1">Manage products and inventory</p>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-6 py-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card data-ocid="admin.card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Plus className="h-5 w-5" /> Add New Product
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="prod-name">Product Name *</Label>
                    <Input
                      id="prod-name"
                      required
                      value={form.name}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, name: e.target.value }))
                      }
                      placeholder="e.g. Wireless Headphones"
                      data-ocid="admin.input"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="prod-category">Category *</Label>
                    <Select
                      value={form.category}
                      onValueChange={(v) =>
                        setForm((f) => ({ ...f, category: v as Category }))
                      }
                    >
                      <SelectTrigger data-ocid="admin.select">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {CATEGORY_OPTIONS.map((c) => (
                          <SelectItem key={c.value} value={c.value}>
                            {c.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="prod-price">Price (₹) *</Label>
                    <Input
                      id="prod-price"
                      required
                      type="number"
                      step="0.01"
                      min="0"
                      value={form.price}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, price: e.target.value }))
                      }
                      placeholder="e.g. 999.00"
                      data-ocid="admin.input"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="prod-stock">Stock *</Label>
                    <Input
                      id="prod-stock"
                      required
                      type="number"
                      min="0"
                      value={form.stock}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, stock: e.target.value }))
                      }
                      placeholder="e.g. 50"
                      data-ocid="admin.input"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="prod-rating">Rating (0-5)</Label>
                    <Input
                      id="prod-rating"
                      type="number"
                      step="0.1"
                      min="0"
                      max="5"
                      value={form.rating}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, rating: e.target.value }))
                      }
                      data-ocid="admin.input"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="prod-image">Image URL</Label>
                    <Input
                      id="prod-image"
                      type="url"
                      value={form.imageUrl}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, imageUrl: e.target.value }))
                      }
                      placeholder="https://..."
                      data-ocid="admin.input"
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="prod-desc">Description *</Label>
                  <Textarea
                    id="prod-desc"
                    required
                    value={form.description}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, description: e.target.value }))
                    }
                    placeholder="Product description..."
                    rows={3}
                    data-ocid="admin.textarea"
                  />
                </div>
                <Button
                  type="submit"
                  disabled={isSaving}
                  className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90"
                  data-ocid="admin.submit_button"
                >
                  {isSaving ? (
                    <span className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full" />
                  ) : (
                    <Plus className="h-4 w-4" />
                  )}
                  {isSaving ? "Adding..." : "Add Product"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
