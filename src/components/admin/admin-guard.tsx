import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "@/contexts/auth-context";

export function AdminGuard() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="size-8 animate-spin rounded-full border-4 border-nimtim-navy border-t-transparent" />
      </div>
    );
  }

  if (!user) return <Navigate to="/admin" replace />;

  return <Outlet />;
}
