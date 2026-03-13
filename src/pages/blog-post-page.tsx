import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { api } from "@/lib/api";
import { SeoHead } from "@/components/seo/seo-head";
import { BlogPostingSchema, BreadcrumbSchema } from "@/components/seo/json-ld";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AnimateIn } from "@/components/ui/animate-in";
import { ArrowLeft, Calendar, User } from "lucide-react";

interface Post {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  body: string;
  cover_image: string;
  category: { id: number; name: string } | null;
  tags: string[];
  author: { id: number; name: string };
  created_at: string;
}

export function BlogPostPage() {
  const { slug } = useParams();
  const [post, setPost] = useState<Post | null>(null);
  const [relatedPosts, setRelatedPosts] = useState<Post[]>([]);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    api<Post>(`/posts/${slug}`)
      .then((p) => {
        setPost(p);
        if (p.category) {
          api<{ data: Post[] }>(`/posts?status=published&category_id=${p.category.id}&per_page=3`)
            .then((res) => setRelatedPosts(res.data.filter((r) => r.id !== p.id).slice(0, 2)));
        }
      })
      .catch(() => setNotFound(true));
  }, [slug]);

  if (notFound) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center">
        <h1 className="text-3xl font-bold text-nimtim-navy">Post Not Found</h1>
        <p className="mt-2 text-muted-foreground">The blog post you're looking for doesn't exist.</p>
        <Button render={<Link to="/blog" />} className="mt-6 bg-nimtim-navy text-white">
          <ArrowLeft className="mr-2 size-4" /> Back to Blog
        </Button>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="size-8 animate-spin rounded-full border-4 border-nimtim-navy border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="bg-nimtim-light">
      <SeoHead
        title={`${post.title} | Nimtim Blog`}
        description={post.excerpt || post.title}
        path={`/blog/${post.slug}`}
        ogImage={post.cover_image || undefined}
      />
      <BlogPostingSchema
        title={post.title}
        excerpt={post.excerpt}
        body={post.body}
        coverImage={post.cover_image || undefined}
        authorName={post.author.name}
        datePublished={post.created_at}
        slug={post.slug}
        tags={post.tags}
      />
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://nimtimlogistics.com/" },
          { name: "Blog", url: "https://nimtimlogistics.com/blog" },
          { name: post.title, url: `https://nimtimlogistics.com/blog/${post.slug}` },
        ]}
      />
      {/* Cover Image */}
      {post.cover_image && (
        <div className="relative h-64 md:h-96">
          <img src={post.cover_image} alt={post.title} loading="eager" decoding="async" className="size-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        </div>
      )}

      <div className="container mx-auto px-4 py-10">
        <AnimateIn>
          <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-nimtim-navy hover:underline">
            <ArrowLeft className="size-4" /> Back to Blog
          </Link>

          <article className="mx-auto mt-6 max-w-3xl">
            {post.category && (
              <Badge className="mb-3 bg-nimtim-grey/20 text-nimtim-navy">{post.category.name}</Badge>
            )}
            <h1 className="font-heading text-3xl font-extrabold text-nimtim-dark md:text-4xl">
              {post.title}
            </h1>

            <div className="mt-4 flex items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <User className="size-4" /> {post.author.name}
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="size-4" /> {new Date(post.created_at).toLocaleDateString()}
              </span>
            </div>

            {post.excerpt && (
              <p className="mt-6 text-lg italic text-muted-foreground">{post.excerpt}</p>
            )}

            <div className="prose prose-slate mt-8 max-w-none whitespace-pre-wrap text-nimtim-dark">
              {post.body}
            </div>

            {post.tags && post.tags.length > 0 && (
              <div className="mt-8 flex flex-wrap gap-2 border-t pt-6">
                {post.tags.map((tag) => (
                  <Badge key={tag} variant="outline">{tag}</Badge>
                ))}
              </div>
            )}
          </article>
        </AnimateIn>

        {/* Related Posts */}
        {relatedPosts.length > 0 && (
          <div className="mx-auto mt-12 max-w-3xl border-t pt-8">
            <h2 className="font-heading text-xl font-bold text-nimtim-dark">Related Posts</h2>
            <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {relatedPosts.map((rp) => (
                <Link key={rp.id} to={`/blog/${rp.slug}`} className="group block rounded-xl bg-white p-4 shadow-sm transition-shadow hover:shadow-md">
                  <h3 className="font-heading font-bold text-nimtim-dark group-hover:text-nimtim-navy">{rp.title}</h3>
                  {rp.excerpt && <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{rp.excerpt}</p>}
                  <p className="mt-2 text-xs text-muted-foreground">{new Date(rp.created_at).toLocaleDateString()}</p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
