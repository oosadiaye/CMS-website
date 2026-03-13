import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Save } from "lucide-react";

export function SettingsEditor() {
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    address: "",
    email: "",
    phones: "",
    business_hours: "",
    social_facebook: "",
    social_twitter: "",
    social_instagram: "",
    social_linkedin: "",
    cta_heading: "",
    cta_subtitle: "",
    stats: "",
  });

  useEffect(() => {
    api<Record<string, string>>("/settings").then((settings) => {
      setForm({
        address: settings.address || "",
        email: settings.email || "",
        phones: settings.phones || "",
        business_hours: settings.business_hours || "",
        social_facebook: settings.social_facebook || "",
        social_twitter: settings.social_twitter || "",
        social_instagram: settings.social_instagram || "",
        social_linkedin: settings.social_linkedin || "",
        cta_heading: settings.cta_heading || "",
        cta_subtitle: settings.cta_subtitle || "",
        stats: settings.stats || "",
      });
    });
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api("/settings", { method: "PUT", body: form });
      alert("Settings updated!");
    } catch (err) {
      alert(err instanceof Error ? err.message : "Save failed");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-nimtim-navy">Site Settings</h1>
      <p className="mt-1 text-sm text-muted-foreground">Manage company details, social links, and CTA content.</p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-6">
        {/* Company Details */}
        <Card className="border-none shadow-sm">
          <CardContent className="space-y-5 p-6">
            <h2 className="text-lg font-semibold text-nimtim-dark">Company Details</h2>

            <div className="space-y-2">
              <Label htmlFor="address">Office Address</Label>
              <Textarea id="address" rows={2} value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phones">Phone Numbers (JSON array)</Label>
                <Input id="phones" value={form.phones} onChange={(e) => setForm({ ...form, phones: e.target.value })} placeholder='["+234..."]' />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="business_hours">Business Hours</Label>
              <Input id="business_hours" value={form.business_hours} onChange={(e) => setForm({ ...form, business_hours: e.target.value })} placeholder="Mon - Fri: 8AM - 6PM" />
            </div>
          </CardContent>
        </Card>

        {/* Social Links */}
        <Card className="border-none shadow-sm">
          <CardContent className="space-y-5 p-6">
            <h2 className="text-lg font-semibold text-nimtim-dark">Social Media Links</h2>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="social_facebook">Facebook</Label>
                <Input id="social_facebook" value={form.social_facebook} onChange={(e) => setForm({ ...form, social_facebook: e.target.value })} placeholder="https://facebook.com/..." />
              </div>
              <div className="space-y-2">
                <Label htmlFor="social_twitter">Twitter / X</Label>
                <Input id="social_twitter" value={form.social_twitter} onChange={(e) => setForm({ ...form, social_twitter: e.target.value })} placeholder="https://x.com/..." />
              </div>
              <div className="space-y-2">
                <Label htmlFor="social_instagram">Instagram</Label>
                <Input id="social_instagram" value={form.social_instagram} onChange={(e) => setForm({ ...form, social_instagram: e.target.value })} placeholder="https://instagram.com/..." />
              </div>
              <div className="space-y-2">
                <Label htmlFor="social_linkedin">LinkedIn</Label>
                <Input id="social_linkedin" value={form.social_linkedin} onChange={(e) => setForm({ ...form, social_linkedin: e.target.value })} placeholder="https://linkedin.com/..." />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* CTA Section */}
        <Card className="border-none shadow-sm">
          <CardContent className="space-y-5 p-6">
            <h2 className="text-lg font-semibold text-nimtim-dark">CTA Section</h2>

            <div className="space-y-2">
              <Label htmlFor="cta_heading">CTA Heading</Label>
              <Input id="cta_heading" value={form.cta_heading} onChange={(e) => setForm({ ...form, cta_heading: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="cta_subtitle">CTA Subtitle</Label>
              <Input id="cta_subtitle" value={form.cta_subtitle} onChange={(e) => setForm({ ...form, cta_subtitle: e.target.value })} />
            </div>
          </CardContent>
        </Card>

        {/* Stats */}
        <Card className="border-none shadow-sm">
          <CardContent className="space-y-5 p-6">
            <h2 className="text-lg font-semibold text-nimtim-dark">Homepage Stats</h2>
            <div className="space-y-2">
              <Label htmlFor="stats">Stats (JSON)</Label>
              <Textarea id="stats" rows={4} value={form.stats} onChange={(e) => setForm({ ...form, stats: e.target.value })} placeholder='[{"label":"Shipments","value":5000}]' />
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end">
          <Button type="submit" disabled={saving} className="bg-nimtim-navy hover:bg-nimtim-navy-dark text-white">
            <Save className="mr-2 size-4" />
            {saving ? "Saving..." : "Save All Settings"}
          </Button>
        </div>
      </form>
    </div>
  );
}
