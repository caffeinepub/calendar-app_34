import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Save, User } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { UserRole } from "../backend";
import type { UserProfile } from "../backend";
import { useActor } from "../hooks/useActor";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

export default function ProfilePage() {
  const { actor } = useActor();
  const { identity, login } = useInternetIdentity();
  const [profile, setProfile] = useState<UserProfile>({
    name: "",
    role: UserRole.guest,
    shippingAddress: "",
  });
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (!actor || !identity) return;
    actor
      .getCallerUserProfile()
      .then((p) => {
        if (p) setProfile(p);
      })
      .catch(console.error);
  }, [actor, identity]);

  const handleSave = async () => {
    if (!actor || !identity) {
      toast.error("Please login first");
      return;
    }
    setIsSaving(true);
    try {
      await actor.saveCallerUserProfile(profile);
      toast.success("Profile saved successfully!");
    } catch (err) {
      toast.error("Failed to save profile");
      console.error(err);
    } finally {
      setIsSaving(false);
    }
  };

  if (!identity) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-6 py-20">
        <User className="h-16 w-16 text-muted-foreground mb-4" />
        <h2 className="font-display font-bold text-2xl mb-2">Login Required</h2>
        <p className="text-muted-foreground mb-8">
          Please login to view your profile.
        </p>
        <Button
          onClick={login}
          className="bg-primary text-primary-foreground"
          data-ocid="profile.primary_button"
        >
          Login
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <div className="bg-navy text-white py-10 px-6">
        <div className="max-w-2xl mx-auto">
          <h1 className="font-display font-bold text-3xl">My Profile</h1>
          <p className="text-white/60 mt-1">Manage your account settings</p>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-6 py-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="flex items-center gap-4 mb-8">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
              <User className="h-8 w-8 text-primary" />
            </div>
            <div>
              <p className="font-semibold text-lg">
                {profile.name || "Anonymous User"}
              </p>
              <p className="text-sm text-muted-foreground">
                {identity.getPrincipal().toString().slice(0, 20)}...
              </p>
            </div>
          </div>

          <Card data-ocid="profile.card">
            <CardHeader>
              <CardTitle>Profile Details</CardTitle>
              <CardDescription>
                Update your name and shipping address
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  placeholder="Enter your name"
                  value={profile.name}
                  onChange={(e) =>
                    setProfile((p) => ({ ...p, name: e.target.value }))
                  }
                  data-ocid="profile.input"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="address">Shipping Address</Label>
                <Textarea
                  id="address"
                  placeholder="Enter your shipping address"
                  value={profile.shippingAddress}
                  onChange={(e) =>
                    setProfile((p) => ({
                      ...p,
                      shippingAddress: e.target.value,
                    }))
                  }
                  rows={3}
                  data-ocid="profile.textarea"
                />
              </div>
              <Button
                onClick={handleSave}
                disabled={isSaving}
                className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90"
                data-ocid="profile.save_button"
              >
                {isSaving ? (
                  <span className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full" />
                ) : (
                  <Save className="h-4 w-4" />
                )}
                {isSaving ? "Saving..." : "Save Profile"}
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
