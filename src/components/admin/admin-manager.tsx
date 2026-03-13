import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { useAuth } from "@/contexts/auth-context";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { Plus, Trash2, Shield } from "lucide-react";

interface Admin {
  id: number;
  name: string;
  email: string;
  role: "super_admin" | "admin";
  created_at: string;
}

export function AdminManager() {
  const { user } = useAuth();
  const [admins, setAdmins] = useState<Admin[]>([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "admin" as "admin" | "super_admin",
  });

  const fetchAll = () => api<Admin[]>("/admins").then(setAdmins);

  useEffect(() => { fetchAll(); }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api("/admins", { method: "POST", body: form });
      setDialogOpen(false);
      setForm({ name: "", email: "", password: "", role: "admin" });
      fetchAll();
    } catch (err) {
      alert(err instanceof Error ? err.message : "Failed to create admin");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (id === user?.id) {
      alert("You cannot delete yourself.");
      return;
    }
    if (!confirm("Delete this admin?")) return;
    try {
      await api(`/admins/${id}`, { method: "DELETE" });
      fetchAll();
    } catch (err) {
      alert(err instanceof Error ? err.message : "Failed to delete");
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-nimtim-navy">Admin Users</h1>
          <p className="text-sm text-muted-foreground">{admins.length} administrators</p>
        </div>
        <Button onClick={() => setDialogOpen(true)} className="bg-nimtim-navy hover:bg-nimtim-navy-dark text-white">
          <Plus className="mr-2 size-4" /> Add Admin
        </Button>
      </div>

      <Card className="mt-6 border-none shadow-sm">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b bg-muted/50">
                  <th className="px-4 py-3 text-left font-medium">Name</th>
                  <th className="px-4 py-3 text-left font-medium">Email</th>
                  <th className="px-4 py-3 text-left font-medium">Role</th>
                  <th className="px-4 py-3 text-left font-medium">Joined</th>
                  <th className="px-4 py-3 text-right font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {admins.map((admin) => (
                  <tr key={admin.id} className="border-b last:border-0 hover:bg-muted/30">
                    <td className="px-4 py-3 font-medium text-nimtim-dark">
                      <div className="flex items-center gap-2">
                        {admin.name}
                        {admin.id === user?.id && <span className="text-xs text-muted-foreground">(you)</span>}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">{admin.email}</td>
                    <td className="px-4 py-3">
                      <Badge className={admin.role === "super_admin" ? "bg-purple-100 text-purple-700" : "bg-blue-100 text-blue-700"}>
                        <Shield className="mr-1 size-3" />
                        {admin.role === "super_admin" ? "Super Admin" : "Admin"}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">{new Date(admin.created_at).toLocaleDateString()}</td>
                    <td className="px-4 py-3 text-right">
                      {admin.id !== user?.id && (
                        <Button variant="ghost" size="icon" onClick={() => handleDelete(admin.id)} className="text-destructive hover:text-destructive">
                          <Trash2 className="size-4" />
                        </Button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <form onSubmit={handleCreate}>
            <DialogHeader>
              <DialogTitle>Add New Admin</DialogTitle>
            </DialogHeader>
            <div className="mt-4 space-y-4">
              <div className="space-y-2">
                <Label htmlFor="a-name">Name *</Label>
                <Input id="a-name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="a-email">Email *</Label>
                <Input id="a-email" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="a-password">Password *</Label>
                <Input id="a-password" type="password" required minLength={8} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="a-role">Role</Label>
                <Select value={form.role} onValueChange={(val) => setForm({ ...form, role: (val as "admin" | "super_admin") ?? "admin" })}>
                  <SelectTrigger id="a-role">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="admin">Admin</SelectItem>
                    <SelectItem value="super_admin">Super Admin</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter className="mt-4">
              <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
              <Button type="submit" disabled={saving} className="bg-nimtim-navy hover:bg-nimtim-navy-dark text-white">
                {saving ? "Creating..." : "Create Admin"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
