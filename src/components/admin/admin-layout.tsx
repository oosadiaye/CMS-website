import { useState } from "react";
import { Outlet } from "react-router-dom";
import { AdminSidebar } from "./admin-sidebar";
import { Menu, ExternalLink } from "lucide-react";

export function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-nimtim-light">
      <AdminSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Top bar */}
        <header className="flex h-14 items-center border-b bg-white px-4 lg:px-6">
          <button
            onClick={() => setSidebarOpen(true)}
            className="mr-4 lg:hidden"
          >
            <Menu className="size-5 text-nimtim-dark" />
          </button>
          <div className="ml-auto flex items-center gap-4">
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-sm text-nimtim-navy transition-colors hover:bg-nimtim-light"
            >
              <ExternalLink className="size-3.5" />
              View Website
            </a>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
