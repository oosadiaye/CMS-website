import { lazy, Suspense } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { RootLayout } from "@/components/layout/root-layout";
import { HomePage } from "@/pages/home-page";

// Lazy load secondary public pages
const AboutPage = lazy(() => import("@/pages/about-page").then((m) => ({ default: m.AboutPage })));
const ServicesPage = lazy(() => import("@/pages/services-page").then((m) => ({ default: m.ServicesPage })));
const TrackingPage = lazy(() => import("@/pages/tracking-page").then((m) => ({ default: m.TrackingPage })));
const ContactPage = lazy(() => import("@/pages/contact-page").then((m) => ({ default: m.ContactPage })));
const BlogPage = lazy(() => import("@/pages/blog-page").then((m) => ({ default: m.BlogPage })));
const BlogPostPage = lazy(() => import("@/pages/blog-post-page").then((m) => ({ default: m.BlogPostPage })));
const NotFoundPage = lazy(() => import("@/pages/not-found-page").then((m) => ({ default: m.NotFoundPage })));

// Lazy load all admin routes
const LoginPage = lazy(() => import("@/components/admin/login-page").then((m) => ({ default: m.LoginPage })));
const AdminGuard = lazy(() => import("@/components/admin/admin-guard").then((m) => ({ default: m.AdminGuard })));
const AdminLayout = lazy(() => import("@/components/admin/admin-layout").then((m) => ({ default: m.AdminLayout })));
const Dashboard = lazy(() => import("@/components/admin/dashboard").then((m) => ({ default: m.Dashboard })));
const BlogManager = lazy(() => import("@/components/admin/blog-manager").then((m) => ({ default: m.BlogManager })));
const BlogEditor = lazy(() => import("@/components/admin/blog-editor").then((m) => ({ default: m.BlogEditor })));
const CategoryManager = lazy(() => import("@/components/admin/category-manager").then((m) => ({ default: m.CategoryManager })));
const ServicesManager = lazy(() => import("@/components/admin/services-manager").then((m) => ({ default: m.ServicesManager })));
const ServiceEditor = lazy(() => import("@/components/admin/service-editor").then((m) => ({ default: m.ServiceEditor })));
const TestimonialsManager = lazy(() => import("@/components/admin/testimonials-manager").then((m) => ({ default: m.TestimonialsManager })));
const SubmissionsViewer = lazy(() => import("@/components/admin/submissions-viewer").then((m) => ({ default: m.SubmissionsViewer })));
const SubmissionDetail = lazy(() => import("@/components/admin/submission-detail").then((m) => ({ default: m.SubmissionDetail })));
const AdminManager = lazy(() => import("@/components/admin/admin-manager").then((m) => ({ default: m.AdminManager })));
const HeroEditor = lazy(() => import("@/components/admin/hero-editor").then((m) => ({ default: m.HeroEditor })));
const SettingsEditor = lazy(() => import("@/components/admin/settings-editor").then((m) => ({ default: m.SettingsEditor })));
const PasswordChange = lazy(() => import("@/components/admin/password-change").then((m) => ({ default: m.PasswordChange })));

function PageLoader() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="size-8 animate-spin rounded-full border-4 border-nimtim-navy border-t-transparent" />
    </div>
  );
}

function SuspenseRoute({ children }: { children: React.ReactNode }) {
  return <Suspense fallback={<PageLoader />}>{children}</Suspense>;
}

const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "about", element: <SuspenseRoute><AboutPage /></SuspenseRoute> },
      { path: "services", element: <SuspenseRoute><ServicesPage /></SuspenseRoute> },
      { path: "tracking", element: <SuspenseRoute><TrackingPage /></SuspenseRoute> },
      { path: "contact", element: <SuspenseRoute><ContactPage /></SuspenseRoute> },
      { path: "blog", element: <SuspenseRoute><BlogPage /></SuspenseRoute> },
      { path: "blog/:slug", element: <SuspenseRoute><BlogPostPage /></SuspenseRoute> },
      { path: "*", element: <SuspenseRoute><NotFoundPage /></SuspenseRoute> },
    ],
  },
  // Admin login (no layout)
  { path: "admin", element: <SuspenseRoute><LoginPage /></SuspenseRoute> },
  // Admin authenticated routes
  {
    element: <SuspenseRoute><AdminGuard /></SuspenseRoute>,
    children: [
      {
        element: <SuspenseRoute><AdminLayout /></SuspenseRoute>,
        children: [
          { path: "admin/dashboard", element: <SuspenseRoute><Dashboard /></SuspenseRoute> },
          { path: "admin/posts", element: <SuspenseRoute><BlogManager /></SuspenseRoute> },
          { path: "admin/posts/new", element: <SuspenseRoute><BlogEditor /></SuspenseRoute> },
          { path: "admin/posts/:id", element: <SuspenseRoute><BlogEditor /></SuspenseRoute> },
          { path: "admin/categories", element: <SuspenseRoute><CategoryManager /></SuspenseRoute> },
          { path: "admin/services", element: <SuspenseRoute><ServicesManager /></SuspenseRoute> },
          { path: "admin/services/new", element: <SuspenseRoute><ServiceEditor /></SuspenseRoute> },
          { path: "admin/services/:id", element: <SuspenseRoute><ServiceEditor /></SuspenseRoute> },
          { path: "admin/testimonials", element: <SuspenseRoute><TestimonialsManager /></SuspenseRoute> },
          { path: "admin/submissions", element: <SuspenseRoute><SubmissionsViewer /></SuspenseRoute> },
          { path: "admin/submissions/:id", element: <SuspenseRoute><SubmissionDetail /></SuspenseRoute> },
          { path: "admin/admins", element: <SuspenseRoute><AdminManager /></SuspenseRoute> },
          { path: "admin/hero", element: <SuspenseRoute><HeroEditor /></SuspenseRoute> },
          { path: "admin/settings", element: <SuspenseRoute><SettingsEditor /></SuspenseRoute> },
          { path: "admin/password", element: <SuspenseRoute><PasswordChange /></SuspenseRoute> },
        ],
      },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
