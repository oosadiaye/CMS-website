import { useState } from "react";
import { api } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Save } from "lucide-react";

export function PasswordChange() {
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    current_password: "",
    password: "",
    password_confirmation: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.password !== form.password_confirmation) {
      alert("Passwords do not match.");
      return;
    }
    setSaving(true);
    try {
      await api("/auth/password", { method: "PUT", body: form });
      alert("Password changed successfully!");
      setForm({ current_password: "", password: "", password_confirmation: "" });
    } catch (err) {
      alert(err instanceof Error ? err.message : "Failed to change password");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-nimtim-navy">Change Password</h1>
      <p className="mt-1 text-sm text-muted-foreground">Update your account password.</p>

      <form onSubmit={handleSubmit} className="mt-6">
        <Card className="max-w-md border-none shadow-sm">
          <CardContent className="space-y-5 p-6">
            <div className="space-y-2">
              <Label htmlFor="current_password">Current Password *</Label>
              <Input id="current_password" type="password" required value={form.current_password} onChange={(e) => setForm({ ...form, current_password: e.target.value })} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">New Password *</Label>
              <Input id="password" type="password" required minLength={8} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password_confirmation">Confirm New Password *</Label>
              <Input id="password_confirmation" type="password" required minLength={8} value={form.password_confirmation} onChange={(e) => setForm({ ...form, password_confirmation: e.target.value })} />
            </div>

            <div className="flex justify-end pt-4">
              <Button type="submit" disabled={saving} className="bg-nimtim-navy hover:bg-nimtim-navy-dark text-white">
                <Save className="mr-2 size-4" />
                {saving ? "Saving..." : "Change Password"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </form>
    </div>
  );
}
