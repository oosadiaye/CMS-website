import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ChevronRight, Home } from 'lucide-react';
import { schemas } from './SEO';

export default function Breadcrumb({ items }) {
  return (
    <nav aria-label="Breadcrumb" className="bg-primary-50 border-b border-primary-100">
      {/* BreadcrumbList JSON-LD */}
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify(schemas.breadcrumbList(items))}
        </script>
      </Helmet>
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-3">
        <ol className="flex items-center gap-2 text-sm">
          <li>
            <Link to="/" className="text-primary-600 hover:text-primary-700 transition-colors flex items-center gap-1">
              <Home size={14} />
              Home
            </Link>
          </li>
          {items.map((item, index) => (
            <li key={index} className="flex items-center gap-2">
              <ChevronRight size={14} className="text-slate-400" aria-hidden="true" />
              {index === items.length - 1 ? (
                <span className="text-slate-600 font-medium" aria-current="page">{item.label}</span>
              ) : (
                <Link to={item.path} className="text-primary-600 hover:text-primary-700 transition-colors">
                  {item.label}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </div>
    </nav>
  );
}
