import { Link, useLocation } from "react-router-dom";
import { useAuth } from "@/contexts/auth-context";
import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";
import {
  LayoutDashboard,
  FileText,
  FolderOpen,
  Package,
  MessageSquareQuote,
  Mail,
  Users,
  Settings,
  Image,
  Key,
  LogOut,
  X,
} from "lucide-react";

interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

interface NavGroup {
  title: string;
  items: NavItem[];
}

const navGroups: NavGroup[] = [
  {
    title: "Overview",
    items: [
      { label: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
    ],
  },
  {
    title: "Content",
    items: [
      { label: "Blog Posts", href: "/admin/posts", icon: FileText },
      { label: "Categories", href: "/admin/categories", icon: FolderOpen },
      { label: "Services", href: "/admin/services", icon: Package },
      { label: "Testimonials", href: "/admin/testimonials", icon: MessageSquareQuote },
    ],
  },
  {
    title: "Communication",
    items: [
      { label: "Submissions", href: "/admin/submissions", icon: Mail },
    ],
  },
  {
    title: "Website",
    items: [
      { label: "Hero Section", href: "/admin/hero", icon: Image },
      { label: "Site Settings", href: "/admin/settings", icon: Settings },
    ],
  },
  {
    title: "Account",
    items: [
      { label: "Change Password", href: "/admin/password", icon: Key },
    ],
  },
];

interface AdminSidebarProps {
  open: boolean;
  onClose: () => void;
}

export function AdminSidebar({ open, onClose }: AdminSidebarProps) {
  const location = useLocation();
  const { user, logout, isSuperAdmin } = useAuth();

  // Insert "Admin Users" into Account group for super admins
  const groups = navGroups.map((group) => {
    if (group.title === "Account" && isSuperAdmin) {
      return {
        ...group,
        items: [
          { label: "Admin Users", href: "/admin/admins", icon: Users },
          ...group.items,
        ],
      };
    }
    return group;
  });

  return (
    <>
      {/* Overlay */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-nimtim-navy text-white transition-transform lg:static lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* Header */}
        <div className="flex h-16 items-center justify-between border-b border-white/10 px-4">
          <Link to="/admin/dashboard" className="text-lg font-bold" onClick={onClose}>
            Nimtim Admin
          </Link>
          <button onClick={onClose} className="lg:hidden">
            <X className="size-5" />
          </button>
        </div>

        {/* User info */}
        <div className="border-b border-white/10 px-4 py-3">
          <p className="text-sm font-medium">{user?.name}</p>
          <p className="text-xs text-white/60">{user?.role === "super_admin" ? "Super Admin" : "Admin"}</p>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto p-3">
          {groups.map((group) => (
            <div key={group.title} className="mb-4">
              <p className="mb-1.5 px-3 text-[10px] font-semibold uppercase tracking-widest text-white/40">
                {group.title}
              </p>
              <ul className="space-y-0.5">
                {group.items.map((item) => {
                  const isActive = location.pathname === item.href ||
                    (item.href !== "/admin/dashboard" && location.pathname.startsWith(item.href));
                  return (
                    <li key={item.href}>
                      <Link
                        to={item.href}
                        onClick={onClose}
                        className={cn(
                          "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
                          isActive
                            ? "bg-white/15 text-white"
                            : "text-white/70 hover:bg-white/10 hover:text-white"
                        )}
                      >
                        <item.icon className="size-4 shrink-0" />
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        {/* Logout */}
        <div className="border-t border-white/10 p-3">
          <button
            onClick={logout}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-white/70 transition-colors hover:bg-white/10 hover:text-white"
          >
            <LogOut className="size-4" />
            Sign Out
          </button>
        </div>
      </aside>
    </>
  );
}
