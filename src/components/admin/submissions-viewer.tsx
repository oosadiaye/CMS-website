import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Eye, Trash2 } from "lucide-react";

interface Submission {
  id: number;
  full_name: string;
  email: string;
  subject: string;
  is_read: boolean;
  created_at: string;
}

interface PaginatedSubmissions {
  data: Submission[];
  current_page: number;
  last_page: number;
}

export function SubmissionsViewer() {
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [page, setPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);

  const fetchAll = async (p = 1) => {
    const data = await api<PaginatedSubmissions>(`/submissions?per_page=20&page=${p}`);
    setSubmissions(data.data);
    setPage(data.current_page);
    setLastPage(data.last_page);
  };

  useEffect(() => { fetchAll(); }, []);

  const handleDelete = async (id: number) => {
    if (!confirm("Delete this submission?")) return;
    try {
      await api(`/submissions/${id}`, { method: "DELETE" });
      fetchAll(page);
    } catch (err) {
      alert(err instanceof Error ? err.message : "Failed to delete");
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-nimtim-navy">Contact Submissions</h1>
      <p className="text-sm text-muted-foreground">{submissions.length} submissions on this page</p>

      <Card className="mt-6 border-none shadow-sm">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b bg-muted/50">
                  <th className="px-4 py-3 text-left font-medium">Name</th>
                  <th className="px-4 py-3 text-left font-medium">Email</th>
                  <th className="px-4 py-3 text-left font-medium">Subject</th>
                  <th className="px-4 py-3 text-left font-medium">Status</th>
                  <th className="px-4 py-3 text-left font-medium">Date</th>
                  <th className="px-4 py-3 text-right font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {submissions.map((sub) => (
                  <tr key={sub.id} className={`border-b last:border-0 hover:bg-muted/30 ${!sub.is_read ? "bg-blue-50/50" : ""}`}>
                    <td className={`px-4 py-3 ${!sub.is_read ? "font-semibold text-nimtim-dark" : "text-muted-foreground"}`}>{sub.full_name}</td>
                    <td className="px-4 py-3 text-muted-foreground">{sub.email}</td>
                    <td className="px-4 py-3 text-muted-foreground">{sub.subject}</td>
                    <td className="px-4 py-3">
                      <Badge className={sub.is_read ? "bg-gray-100 text-gray-600" : "bg-blue-100 text-blue-700"}>
                        {sub.is_read ? "Read" : "New"}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">{new Date(sub.created_at).toLocaleDateString()}</td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-1">
                        <Button variant="ghost" size="icon" render={<Link to={`/admin/submissions/${sub.id}`} />}>
                          <Eye className="size-4" />
                        </Button>
                        <Button variant="ghost" size="icon" onClick={() => handleDelete(sub.id)} className="text-destructive hover:text-destructive">
                          <Trash2 className="size-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
                {submissions.length === 0 && (
                  <tr><td colSpan={6} className="px-4 py-8 text-center text-muted-foreground">No submissions yet.</td></tr>
                )}
              </tbody>
            </table>
          </div>
          {lastPage > 1 && (
            <div className="flex items-center justify-center gap-2 border-t p-4">
              <Button variant="outline" size="sm" disabled={page <= 1} onClick={() => fetchAll(page - 1)}>Previous</Button>
              <span className="text-sm text-muted-foreground">Page {page} of {lastPage}</span>
              <Button variant="outline" size="sm" disabled={page >= lastPage} onClick={() => fetchAll(page + 1)}>Next</Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
