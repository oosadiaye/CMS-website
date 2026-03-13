import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Save } from "lucide-react";

export function HeroEditor() {
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    hero_heading: "",
    hero_highlight: "",
    hero_subtitle: "",
    hero_cta_primary: "",
    hero_cta_secondary: "",
    hero_background_image: "",
  });

  useEffect(() => {
    api<Record<string, string>>("/settings").then((settings) => {
      setForm({
        hero_heading: settings.hero_heading || "",
        hero_highlight: settings.hero_highlight || "",
        hero_subtitle: settings.hero_subtitle || "",
        hero_cta_primary: settings.hero_cta_primary || "",
        hero_cta_secondary: settings.hero_cta_secondary || "",
        hero_background_image: settings.hero_background_image || "",
      });
    });
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api("/settings", { method: "PUT", body: form });
      alert("Hero section updated!");
    } catch (err) {
      alert(err instanceof Error ? err.message : "Save failed");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-nimtim-navy">Hero Section</h1>
      <p className="mt-1 text-sm text-muted-foreground">Edit the homepage hero content.</p>

      <form onSubmit={handleSubmit} className="mt-6">
        <Card className="border-none shadow-sm">
          <CardContent className="space-y-5 p-6">
            <div className="space-y-2">
              <Label htmlFor="hero_heading">Heading</Label>
              <Input id="hero_heading" value={form.hero_heading} onChange={(e) => setForm({ ...form, hero_heading: e.target.value })} placeholder="e.g. Ship Anywhere in the World from" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="hero_highlight">Highlighted Word (shown with grey background)</Label>
              <Input id="hero_highlight" value={form.hero_highlight} onChange={(e) => setForm({ ...form, hero_highlight: e.target.value })} placeholder="e.g. Nigeria" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="hero_subtitle">Subtitle</Label>
              <Input id="hero_subtitle" value={form.hero_subtitle} onChange={(e) => setForm({ ...form, hero_subtitle: e.target.value })} placeholder="Subtitle text" />
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="hero_cta_primary">Primary CTA Text</Label>
                <Input id="hero_cta_primary" value={form.hero_cta_primary} onChange={(e) => setForm({ ...form, hero_cta_primary: e.target.value })} placeholder="e.g. Get a Quote" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="hero_cta_secondary">Secondary CTA Text</Label>
                <Input id="hero_cta_secondary" value={form.hero_cta_secondary} onChange={(e) => setForm({ ...form, hero_cta_secondary: e.target.value })} placeholder="e.g. Track Shipment" />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="hero_background_image">Background Image URL</Label>
              <Input id="hero_background_image" value={form.hero_background_image} onChange={(e) => setForm({ ...form, hero_background_image: e.target.value })} placeholder="https://..." />
            </div>

            <div className="flex justify-end pt-4">
              <Button type="submit" disabled={saving} className="bg-nimtim-navy hover:bg-nimtim-navy-dark text-white">
                <Save className="mr-2 size-4" />
                {saving ? "Saving..." : "Save Changes"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </form>
    </div>
  );
}
