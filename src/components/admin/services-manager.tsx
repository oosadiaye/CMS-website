import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Plus, Edit, Trash2, GripVertical } from "lucide-react";

interface Service {
  id: number;
  title: string;
  icon: string;
  sort_order: number;
  created_at: string;
}

export function ServicesManager() {
  const [services, setServices] = useState<Service[]>([]);

  const fetch = () => api<Service[]>("/services").then(setServices);

  useEffect(() => { fetch(); }, []);

  const deleteService = async (id: number) => {
    if (!confirm("Delete this service?")) return;
    try {
      await api(`/services/${id}`, { method: "DELETE" });
      fetch();
    } catch (err) {
      alert(err instanceof Error ? err.message : "Failed to delete");
    }
  };

  const moveUp = async (index: number) => {
    if (index === 0) return;
    const ids = services.map((s) => s.id);
    [ids[index - 1], ids[index]] = [ids[index], ids[index - 1]];
    await api("/services/reorder", { method: "PUT", body: { ids } });
    fetch();
  };

  const moveDown = async (index: number) => {
    if (index === services.length - 1) return;
    const ids = services.map((s) => s.id);
    [ids[index + 1], ids[index]] = [ids[index], ids[index + 1]];
    await api("/services/reorder", { method: "PUT", body: { ids } });
    fetch();
  };

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-nimtim-navy">Services</h1>
          <p className="text-sm text-muted-foreground">{services.length} services</p>
        </div>
        <Button render={<Link to="/admin/services/new" />} className="bg-nimtim-navy hover:bg-nimtim-navy-dark text-white">
          <Plus className="mr-2 size-4" /> New Service
        </Button>
      </div>

      <Card className="mt-6 border-none shadow-sm">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b bg-muted/50">
                  <th className="px-4 py-3 text-left font-medium">Order</th>
                  <th className="px-4 py-3 text-left font-medium">Title</th>
                  <th className="px-4 py-3 text-left font-medium">Icon</th>
                  <th className="px-4 py-3 text-right font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {services.map((svc, i) => (
                  <tr key={svc.id} className="border-b last:border-0 hover:bg-muted/30">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1">
                        <GripVertical className="size-4 text-muted-foreground" />
                        <Button variant="ghost" size="icon" onClick={() => moveUp(i)} disabled={i === 0} className="size-6 text-xs">▲</Button>
                        <Button variant="ghost" size="icon" onClick={() => moveDown(i)} disabled={i === services.length - 1} className="size-6 text-xs">▼</Button>
                      </div>
                    </td>
                    <td className="px-4 py-3 font-medium text-nimtim-dark">{svc.title}</td>
                    <td className="px-4 py-3 text-muted-foreground">{svc.icon}</td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-1">
                        <Button variant="ghost" size="icon" render={<Link to={`/admin/services/${svc.id}`} />}>
                          <Edit className="size-4" />
                        </Button>
                        <Button variant="ghost" size="icon" onClick={() => deleteService(svc.id)} className="text-destructive hover:text-destructive">
                          <Trash2 className="size-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
                {services.length === 0 && (
                  <tr><td colSpan={4} className="px-4 py-8 text-center text-muted-foreground">No services yet.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
