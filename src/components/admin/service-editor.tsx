import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Save } from "lucide-react";

export function ServiceEditor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = Boolean(id);

  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    title: "",
    description: "",
    icon: "",
    features: "",
    image_url: "",
    sort_order: 0,
  });

  useEffect(() => {
    if (isEditing) {
      api<any>(`/services/${id}`).then((svc) => {
        setForm({
          title: svc.title,
          description: svc.description || "",
          icon: svc.icon || "",
          features: svc.features ? svc.features.join("\n") : "",
          image_url: svc.image_url || "",
          sort_order: svc.sort_order || 0,
        });
      });
    }
  }, [id, isEditing]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const body = {
        ...form,
        features: form.features ? form.features.split("\n").map((f) => f.trim()).filter(Boolean) : [],
      };
      if (isEditing) {
        await api(`/services/${id}`, { method: "PUT", body });
      } else {
        await api("/services", { method: "POST", body });
      }
      navigate("/admin/services");
    } catch (err) {
      alert(err instanceof Error ? err.message : "Save failed");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" onClick={() => navigate("/admin/services")}>
          <ArrowLeft className="size-5" />
        </Button>
        <h1 className="text-2xl font-bold text-nimtim-navy">
          {isEditing ? "Edit Service" : "New Service"}
        </h1>
      </div>

      <form onSubmit={handleSubmit} className="mt-6">
        <Card className="border-none shadow-sm">
          <CardContent className="space-y-5 p-6">
            <div className="space-y-2">
              <Label htmlFor="title">Title *</Label>
              <Input id="title" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Service title" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description *</Label>
              <Textarea id="description" required rows={4} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Service description" />
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="icon">Icon Name</Label>
                <Input id="icon" value={form.icon} onChange={(e) => setForm({ ...form, icon: e.target.value })} placeholder="e.g. Ship, Plane, Truck" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="image_url">Image URL</Label>
                <Input id="image_url" value={form.image_url} onChange={(e) => setForm({ ...form, image_url: e.target.value })} placeholder="https://..." />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="features">Features (one per line)</Label>
              <Textarea id="features" rows={5} value={form.features} onChange={(e) => setForm({ ...form, features: e.target.value })} placeholder={"Feature 1\nFeature 2\nFeature 3"} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="sort_order">Sort Order</Label>
              <Input id="sort_order" type="number" value={form.sort_order} onChange={(e) => setForm({ ...form, sort_order: Number(e.target.value) })} />
            </div>

            <div className="flex justify-end pt-4">
              <Button type="submit" disabled={saving} className="bg-nimtim-navy hover:bg-nimtim-navy-dark text-white">
                <Save className="mr-2 size-4" />
                {saving ? "Saving..." : isEditing ? "Update Service" : "Create Service"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </form>
    </div>
  );
}
