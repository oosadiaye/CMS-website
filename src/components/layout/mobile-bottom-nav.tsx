import { Link, useLocation } from "react-router-dom";
import { Home, Info, Package, Search, Phone } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Home", href: "/", icon: Home },
  { label: "About", href: "/about", icon: Info },
  { label: "Services", href: "/services", icon: Package },
  { label: "Track", href: "/tracking", icon: Search },
  { label: "Contact", href: "/contact", icon: Phone },
];

export function MobileBottomNav() {
  const location = useLocation();

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 border-t bg-white md:hidden"
      aria-label="Mobile navigation"
    >
      <div className="flex items-center justify-around py-2">
        {navItems.map((item) => {
          const isActive = item.href === "/"
            ? location.pathname === "/"
            : location.pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              to={item.href}
              className={cn(
                "flex flex-col items-center gap-0.5 px-3 py-1 text-[10px] font-medium transition-colors",
                isActive
                  ? "text-nimtim-navy"
                  : "text-muted-foreground"
              )}
            >
              <item.icon
                className={cn(
                  "size-5",
                  isActive ? "text-nimtim-navy" : "text-muted-foreground"
                )}
              />
              {item.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
