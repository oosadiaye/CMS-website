import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "@/lib/api";
import { Card, CardContent } from "@/components/ui/card";
import { FileText, Package, MessageSquareQuote, Mail, Eye } from "lucide-react";

interface DashboardData {
  total_posts: number;
  published_posts: number;
  total_services: number;
  total_testimonials: number;
  unread_submissions: number;
  total_submissions: number;
  recent_submissions: {
    id: number;
    full_name: string;
    subject: string;
    is_read: boolean;
    created_at: string;
  }[];
}

export function Dashboard() {
  const [data, setData] = useState<DashboardData | null>(null);

  useEffect(() => {
    api<DashboardData>("/dashboard").then(setData);
  }, []);

  if (!data) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="size-8 animate-spin rounded-full border-4 border-nimtim-navy border-t-transparent" />
      </div>
    );
  }

  const stats = [
    { label: "Blog Posts", value: data.total_posts, sub: `${data.published_posts} published`, icon: FileText, href: "/admin/posts", color: "bg-blue-500" },
    { label: "Services", value: data.total_services, icon: Package, href: "/admin/services", color: "bg-emerald-500" },
    { label: "Testimonials", value: data.total_testimonials, icon: MessageSquareQuote, href: "/admin/testimonials", color: "bg-purple-500" },
    { label: "Submissions", value: data.total_submissions, sub: `${data.unread_submissions} unread`, icon: Mail, href: "/admin/submissions", color: "bg-amber-500" },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-nimtim-navy">Dashboard</h1>
      <p className="mt-1 text-muted-foreground">Welcome to Nimtim admin panel.</p>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Link key={stat.label} to={stat.href}>
            <Card className="border-none shadow-sm transition-shadow hover:shadow-md">
              <CardContent className="flex items-center gap-4 p-5">
                <div className={`flex size-12 shrink-0 items-center justify-center rounded-lg ${stat.color}`}>
                  <stat.icon className="size-6 text-white" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-nimtim-dark">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  {stat.sub && <p className="text-xs text-muted-foreground">{stat.sub}</p>}
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {/* Recent submissions */}
      <Card className="mt-8 border-none shadow-sm">
        <CardContent className="p-5">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-nimtim-dark">Recent Submissions</h2>
            <Link to="/admin/submissions" className="text-sm text-nimtim-navy hover:underline">
              View all
            </Link>
          </div>
          {data.recent_submissions.length === 0 ? (
            <p className="mt-4 text-sm text-muted-foreground">No submissions yet.</p>
          ) : (
            <div className="mt-4 space-y-3">
              {data.recent_submissions.map((sub) => (
                <Link
                  key={sub.id}
                  to={`/admin/submissions/${sub.id}`}
                  className="flex items-center justify-between rounded-lg border p-3 transition-colors hover:bg-nimtim-light"
                >
                  <div>
                    <p className={`text-sm ${sub.is_read ? "text-muted-foreground" : "font-medium text-nimtim-dark"}`}>
                      {sub.full_name}
                    </p>
                    <p className="text-xs text-muted-foreground">{sub.subject}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    {!sub.is_read && <span className="size-2 rounded-full bg-nimtim-navy" />}
                    <Eye className="size-4 text-muted-foreground" />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
