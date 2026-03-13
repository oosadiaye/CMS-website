import { Link } from "react-router-dom";
import { SeoHead } from "@/components/seo/seo-head";
import { Button } from "@/components/ui/button";
import { Home } from "lucide-react";

export function NotFoundPage() {
  return (
    <section className="flex min-h-[60vh] flex-col items-center justify-center px-4 py-20 text-center">
      <SeoHead
        title="Page Not Found | Nimtim Global Logistics"
        description="The page you're looking for doesn't exist."
        path="/404"
        noindex
      />
      <h1 className="text-8xl font-bold text-nimtim-navy">404</h1>
      <h2 className="mt-4 text-2xl font-semibold text-nimtim-dark">
        Page Not Found
      </h2>
      <p className="mt-3 max-w-md text-muted-foreground">
        The page you're looking for doesn't exist or has been moved. Let's get
        you back on track.
      </p>
      <Button
        render={<Link to="/" />}
        className="mt-8 bg-nimtim-navy hover:bg-nimtim-navy-dark text-white"
      >
        <Home className="mr-2 size-4" /> Go Home
      </Button>
    </section>
  );
}
