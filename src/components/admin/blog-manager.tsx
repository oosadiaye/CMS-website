import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Plus, Edit, Trash2, Eye, EyeOff } from "lucide-react";

interface Post {
  id: number;
  title: string;
  slug: string;
  status: "draft" | "published";
  category: { id: number; name: string } | null;
  author: { id: number; name: string };
  created_at: string;
}

interface PaginatedPosts {
  data: Post[];
  current_page: number;
  last_page: number;
}

export function BlogManager() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [page, setPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);

  const fetchPosts = async (p = 1) => {
    const data = await api<PaginatedPosts>(`/posts?per_page=15&page=${p}`);
    setPosts(data.data);
    setPage(data.current_page);
    setLastPage(data.last_page);
  };

  useEffect(() => { fetchPosts(); }, []);

  const toggleStatus = async (id: number) => {
    await api(`/posts/${id}/toggle`, { method: "PATCH" });
    fetchPosts(page);
  };

  const deletePost = async (id: number) => {
    if (!confirm("Delete this post?")) return;
    await api(`/posts/${id}`, { method: "DELETE" });
    fetchPosts(page);
  };

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-nimtim-navy">Blog Posts</h1>
          <p className="text-sm text-muted-foreground">{posts.length} posts</p>
        </div>
        <Button render={<Link to="/admin/posts/new" />} className="bg-nimtim-navy hover:bg-nimtim-navy-dark text-white">
          <Plus className="mr-2 size-4" /> New Post
        </Button>
      </div>

      <Card className="mt-6 border-none shadow-sm">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b bg-muted/50">
                  <th className="px-4 py-3 text-left font-medium">Title</th>
                  <th className="px-4 py-3 text-left font-medium">Category</th>
                  <th className="px-4 py-3 text-left font-medium">Status</th>
                  <th className="px-4 py-3 text-left font-medium">Date</th>
                  <th className="px-4 py-3 text-right font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {posts.map((post) => (
                  <tr key={post.id} className="border-b last:border-0 hover:bg-muted/30">
                    <td className="px-4 py-3 font-medium text-nimtim-dark">{post.title}</td>
                    <td className="px-4 py-3 text-muted-foreground">{post.category?.name || "—"}</td>
                    <td className="px-4 py-3">
                      <Badge className={post.status === "published" ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"}>
                        {post.status}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {new Date(post.created_at).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-1">
                        <Button variant="ghost" size="icon" onClick={() => toggleStatus(post.id)} title="Toggle status">
                          {post.status === "published" ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                        </Button>
                        <Button variant="ghost" size="icon" render={<Link to={`/admin/posts/${post.id}`} />}>
                          <Edit className="size-4" />
                        </Button>
                        <Button variant="ghost" size="icon" onClick={() => deletePost(post.id)} className="text-destructive hover:text-destructive">
                          <Trash2 className="size-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
                {posts.length === 0 && (
                  <tr><td colSpan={5} className="px-4 py-8 text-center text-muted-foreground">No posts yet. Create your first post!</td></tr>
                )}
              </tbody>
            </table>
          </div>
          {lastPage > 1 && (
            <div className="flex items-center justify-center gap-2 border-t p-4">
              <Button variant="outline" size="sm" disabled={page <= 1} onClick={() => fetchPosts(page - 1)}>Previous</Button>
              <span className="text-sm text-muted-foreground">Page {page} of {lastPage}</span>
              <Button variant="outline" size="sm" disabled={page >= lastPage} onClick={() => fetchPosts(page + 1)}>Next</Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
