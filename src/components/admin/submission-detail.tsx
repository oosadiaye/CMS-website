import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Mail, MailOpen, Trash2 } from "lucide-react";

interface Submission {
  id: number;
  full_name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  is_read: boolean;
  created_at: string;
}

export function SubmissionDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [sub, setSub] = useState<Submission | null>(null);

  useEffect(() => {
    api<Submission>(`/submissions/${id}`).then(setSub);
  }, [id]);

  const toggleRead = async () => {
    if (!sub) return;
    await api(`/submissions/${id}/read`, { method: "PATCH" });
    setSub({ ...sub, is_read: !sub.is_read });
  };

  const handleDelete = async () => {
    if (!confirm("Delete this submission?")) return;
    await api(`/submissions/${id}`, { method: "DELETE" });
    navigate("/admin/submissions");
  };

  if (!sub) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="size-8 animate-spin rounded-full border-4 border-nimtim-navy border-t-transparent" />
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" onClick={() => navigate("/admin/submissions")}>
          <ArrowLeft className="size-5" />
        </Button>
        <h1 className="text-2xl font-bold text-nimtim-navy">Submission</h1>
        <Badge className={sub.is_read ? "bg-gray-100 text-gray-600" : "bg-blue-100 text-blue-700"}>
          {sub.is_read ? "Read" : "New"}
        </Badge>
      </div>

      <Card className="mt-6 border-none shadow-sm">
        <CardContent className="space-y-4 p-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <p className="text-xs font-medium uppercase text-muted-foreground">Name</p>
              <p className="mt-1 text-nimtim-dark">{sub.full_name}</p>
            </div>
            <div>
              <p className="text-xs font-medium uppercase text-muted-foreground">Email</p>
              <p className="mt-1">
                <a href={`mailto:${sub.email}`} className="text-nimtim-navy hover:underline">{sub.email}</a>
              </p>
            </div>
            <div>
              <p className="text-xs font-medium uppercase text-muted-foreground">Phone</p>
              <p className="mt-1 text-nimtim-dark">{sub.phone || "—"}</p>
            </div>
            <div>
              <p className="text-xs font-medium uppercase text-muted-foreground">Date</p>
              <p className="mt-1 text-nimtim-dark">{new Date(sub.created_at).toLocaleString()}</p>
            </div>
          </div>

          <div>
            <p className="text-xs font-medium uppercase text-muted-foreground">Subject</p>
            <p className="mt-1 font-medium text-nimtim-dark">{sub.subject}</p>
          </div>

          <div>
            <p className="text-xs font-medium uppercase text-muted-foreground">Message</p>
            <p className="mt-1 whitespace-pre-wrap text-nimtim-dark">{sub.message}</p>
          </div>

          <div className="flex gap-2 border-t pt-4">
            <Button variant="outline" onClick={toggleRead}>
              {sub.is_read ? <Mail className="mr-2 size-4" /> : <MailOpen className="mr-2 size-4" />}
              {sub.is_read ? "Mark as Unread" : "Mark as Read"}
            </Button>
            <Button variant="outline" onClick={handleDelete} className="text-destructive hover:text-destructive">
              <Trash2 className="mr-2 size-4" /> Delete
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
