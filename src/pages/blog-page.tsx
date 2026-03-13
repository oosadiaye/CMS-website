import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "@/lib/api";
import { SeoHead } from "@/components/seo/seo-head";
import { BreadcrumbSchema } from "@/components/seo/json-ld";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AnimateIn } from "@/components/ui/animate-in";
import { Calendar, ArrowRight } from "lucide-react";

interface Post {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  cover_image: string;
  category: { id: number; name: string } | null;
  author: { id: number; name: string };
  created_at: string;
}

interface Category {
  id: number;
  name: string;
  slug: string;
}

interface PaginatedPosts {
  data: Post[];
  current_page: number;
  last_page: number;
}

export function BlogPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [activeCategory, setActiveCategory] = useState<number | null>(null);
  const [page, setPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);

  const fetchPosts = async (p = 1, catId: number | null = activeCategory) => {
    let url = `/posts?per_page=9&page=${p}&status=published`;
    if (catId) url += `&category_id=${catId}`;
    const data = await api<PaginatedPosts>(url);
    setPosts(data.data);
    setPage(data.current_page);
    setLastPage(data.last_page);
  };

  useEffect(() => {
    api<Category[]>("/categories").then(setCategories);
    fetchPosts();
  }, []);

  const handleCategoryFilter = (catId: number | null) => {
    setActiveCategory(catId);
    fetchPosts(1, catId);
  };

  return (
    <div className="bg-nimtim-light">
      <SeoHead
        title="Blog | Nimtim Global Logistics"
        description="Insights, tips, and news about international shipping and logistics from Nigeria."
        path="/blog"
      />
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://nimtimlogistics.com/" },
          { name: "Blog", url: "https://nimtimlogistics.com/blog" },
        ]}
      />
      {/* Header */}
      <section className="bg-nimtim-navy py-16 text-white">
        <div className="container mx-auto px-4 text-center">
          <AnimateIn>
            <h1 className="font-heading text-4xl font-extrabold md:text-5xl">Our Blog</h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-white/80">
              Insights, tips, and news about international shipping and logistics.
            </p>
          </AnimateIn>
        </div>
      </section>

      {/* Category Filter */}
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-wrap gap-2">
          <Button
            variant={activeCategory === null ? "default" : "outline"}
            size="sm"
            onClick={() => handleCategoryFilter(null)}
            className={activeCategory === null ? "bg-nimtim-navy text-white" : ""}
          >
            All
          </Button>
          {categories.map((cat) => (
            <Button
              key={cat.id}
              variant={activeCategory === cat.id ? "default" : "outline"}
              size="sm"
              onClick={() => handleCategoryFilter(cat.id)}
              className={activeCategory === cat.id ? "bg-nimtim-navy text-white" : ""}
            >
              {cat.name}
            </Button>
          ))}
        </div>
      </div>

      {/* Posts Grid */}
      <div className="container mx-auto px-4 pb-16">
        {posts.length === 0 ? (
          <p className="py-20 text-center text-muted-foreground">No blog posts yet. Check back soon!</p>
        ) : (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post, i) => (
              <AnimateIn key={post.id} delay={i * 0.1}>
                <Link to={`/blog/${post.slug}`} className="group block">
                  <div className="overflow-hidden rounded-xl bg-white shadow-sm transition-shadow hover:shadow-md">
                    {post.cover_image && (
                      <div className="aspect-video overflow-hidden">
                        <img
                          src={post.cover_image}
                          alt={post.title}
                          loading="lazy"
                          decoding="async"
                          className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                    )}
                    <div className="p-5">
                      {post.category && (
                        <Badge className="mb-2 bg-nimtim-grey/20 text-nimtim-navy">
                          {post.category.name}
                        </Badge>
                      )}
                      <h2 className="font-heading text-lg font-bold text-nimtim-dark group-hover:text-nimtim-navy">
                        {post.title}
                      </h2>
                      {post.excerpt && (
                        <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
                          {post.excerpt}
                        </p>
                      )}
                      <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Calendar className="size-3" />
                          {new Date(post.created_at).toLocaleDateString()}
                        </div>
                        <span className="flex items-center gap-1 text-nimtim-navy">
                          Read more <ArrowRight className="size-3" />
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </AnimateIn>
            ))}
          </div>
        )}

        {/* Pagination */}
        {lastPage > 1 && (
          <div className="mt-10 flex items-center justify-center gap-3">
            <Button variant="outline" disabled={page <= 1} onClick={() => fetchPosts(page - 1)}>
              Previous
            </Button>
            <span className="text-sm text-muted-foreground">
              Page {page} of {lastPage}
            </span>
            <Button variant="outline" disabled={page >= lastPage} onClick={() => fetchPosts(page + 1)}>
              Next
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
