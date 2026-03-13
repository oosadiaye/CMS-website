import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { navLinks } from "@/data/navigation";
import { cn } from "@/lib/utils";

export function Navbar() {
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white">
      <div className="mx-auto flex h-14 max-w-7xl items-center px-4 sm:px-6 lg:px-8 md:h-16 md:justify-between">
        {/* Logo — centered on mobile, left on desktop */}
        <Link
          to="/"
          className="mx-auto flex items-center md:mx-0"
        >
          <img
            src="/logo.jpeg"
            alt="Nimtim Global Logistics"
            className="h-9 w-auto sm:h-12"
            style={{ mixBlendMode: "multiply" }}
          />
        </Link>

        {/* Desktop Navigation */}
        <nav
          className="hidden items-center gap-1 md:flex"
          aria-label="Main navigation"
        >
          {navLinks.map((link) => {
            const isActive = location.pathname === link.href;
            return (
              <Link
                key={link.href}
                to={link.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "rounded-md px-3 py-2 text-sm font-medium transition-colors hover:text-nimtim-navy",
                  isActive ? "text-nimtim-navy" : "text-nimtim-dark"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <Button
            render={<Link to="/contact" />}
            className="bg-nimtim-grey hover:bg-nimtim-grey-dark text-white"
          >
            Get a Quote
          </Button>
        </div>
      </div>
    </header>
  );
}
