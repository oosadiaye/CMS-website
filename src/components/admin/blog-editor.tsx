import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Save, Upload, X, ImageIcon } from "lucide-react";

const MAX_WORDS = 2000;

function countWords(text: string): number {
  return text.trim() ? text.trim().split(/\s+/).length : 0;
}

interface Category {
  id: number;
  name: string;
}

export function BlogEditor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = Boolean(id);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [categories, setCategories] = useState<Category[]>([]);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [form, setForm] = useState({
    title: "",
    excerpt: "",
    body: "",
    cover_image: "",
    category_id: "",
    tags: "",
    status: "draft" as "draft" | "published",
  });

  const wordCount = countWords(form.body);
  const isOverLimit = wordCount > MAX_WORDS;

  useEffect(() => {
    api<Category[]>("/categories").then(setCategories);
    if (isEditing) {
      api<any>(`/posts/${id}`).then((post) => {
        setForm({
          title: post.title,
          excerpt: post.excerpt || "",
          body: post.body,
          cover_image: post.cover_image || "",
          category_id: post.category_id ? String(post.category_id) : "",
          tags: post.tags ? post.tags.join(", ") : "",
          status: post.status,
        });
      });
    }
  }, [id, isEditing]);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      alert("Image must be less than 2MB.");
      return;
    }

    if (!file.type.startsWith("image/")) {
      alert("Please select an image file.");
      return;
    }

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("image", file);
      const result = await api<{ url: string }>("/upload", {
        method: "POST",
        body: formData,
      });
      setForm((prev) => ({ ...prev, cover_image: result.url }));
    } catch (err) {
      alert(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isOverLimit) {
      alert(`Content exceeds ${MAX_WORDS} word limit. Currently at ${wordCount} words.`);
      return;
    }
    setSaving(true);
    try {
      const body = {
        ...form,
        category_id: form.category_id ? Number(form.category_id) : null,
        tags: form.tags ? form.tags.split(",").map((t) => t.trim()).filter(Boolean) : [],
      };
      if (isEditing) {
        await api(`/posts/${id}`, { method: "PUT", body });
      } else {
        await api("/posts", { method: "POST", body });
      }
      navigate("/admin/posts");
    } catch (err) {
      alert(err instanceof Error ? err.message : "Save failed");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" onClick={() => navigate("/admin/posts")}>
          <ArrowLeft className="size-5" />
        </Button>
        <h1 className="text-2xl font-bold text-nimtim-navy">
          {isEditing ? "Edit Post" : "New Post"}
        </h1>
      </div>

      <form onSubmit={handleSubmit} className="mt-6">
        <Card className="border-none shadow-sm">
          <CardContent className="space-y-5 p-6">
            <div className="space-y-2">
              <Label htmlFor="title">Title *</Label>
              <Input id="title" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Post title" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="excerpt">Excerpt</Label>
              <Input id="excerpt" value={form.excerpt} onChange={(e) => setForm({ ...form, excerpt: e.target.value })} placeholder="Short summary" />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="body">Body *</Label>
                <span className={`text-xs ${isOverLimit ? "font-semibold text-destructive" : "text-muted-foreground"}`}>
                  {wordCount} / {MAX_WORDS} words
                </span>
              </div>
              <Textarea
                id="body"
                required
                rows={14}
                value={form.body}
                onChange={(e) => setForm({ ...form, body: e.target.value })}
                placeholder="Write your blog post content..."
                className={isOverLimit ? "border-destructive focus:ring-destructive" : ""}
              />
              {isOverLimit && (
                <p className="text-xs text-destructive">
                  Content exceeds the {MAX_WORDS} word limit by {wordCount - MAX_WORDS} words.
                </p>
              )}
            </div>

            {/* Cover Image */}
            <div className="space-y-2">
              <Label>Cover Image</Label>
              <div className="flex flex-col gap-3">
                {form.cover_image ? (
                  <div className="relative overflow-hidden rounded-lg border">
                    <img
                      src={form.cover_image}
                      alt="Cover preview"
                      className="h-48 w-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => setForm({ ...form, cover_image: "" })}
                      className="absolute right-2 top-2 rounded-full bg-black/60 p-1 text-white transition-colors hover:bg-black/80"
                    >
                      <X className="size-4" />
                    </button>
                  </div>
                ) : (
                  <div className="flex h-36 items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 bg-muted/20">
                    <div className="text-center text-muted-foreground">
                      <ImageIcon className="mx-auto mb-1 size-8" />
                      <p className="text-xs">No cover image</p>
                    </div>
                  </div>
                )}
                <div className="flex gap-2">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/jpeg,image/png,image/jpg,image/gif,image/webp"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    disabled={uploading}
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <Upload className="mr-2 size-3.5" />
                    {uploading ? "Uploading..." : "Upload Image"}
                  </Button>
                  <span className="self-center text-xs text-muted-foreground">Max 2MB (JPEG, PNG, GIF, WebP)</span>
                </div>
                <Input
                  value={form.cover_image}
                  onChange={(e) => setForm({ ...form, cover_image: e.target.value })}
                  placeholder="Or paste image URL here..."
                  className="text-xs"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <Select value={form.category_id} onValueChange={(val) => setForm({ ...form, category_id: val ?? "" })}>
                  <SelectTrigger id="category">
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((cat) => (
                      <SelectItem key={cat.id} value={String(cat.id)}>{cat.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="status">Status</Label>
                <Select value={form.status} onValueChange={(val) => setForm({ ...form, status: (val as "draft" | "published") ?? "draft" })}>
                  <SelectTrigger id="status">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="draft">Draft</SelectItem>
                    <SelectItem value="published">Published</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="tags">Tags (comma separated)</Label>
              <Input id="tags" value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })} placeholder="shipping, tips, news" />
            </div>

            <div className="flex justify-end pt-4">
              <Button type="submit" disabled={saving || isOverLimit} className="bg-nimtim-navy hover:bg-nimtim-navy-dark text-white">
                <Save className="mr-2 size-4" />
                {saving ? "Saving..." : isEditing ? "Update Post" : "Create Post"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </form>
    </div>
  );
}
