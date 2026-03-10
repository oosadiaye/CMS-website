import { Link, useLocation } from 'react-router-dom';
import { Home, Users, MapPin, Shield, Phone } from 'lucide-react';

const navItems = [
  { name: 'Home', path: '/', icon: Home },
  { name: 'About', path: '/about', icon: Users },
  { name: 'Providers', path: '/find-provider', icon: MapPin },
  { name: 'Plans', path: '/plans/individual', icon: Shield },
  { name: 'Contact', path: '/contact', icon: Phone },
];

export default function MobileBottomNav() {
  const { pathname } = useLocation();

  const isActive = (path) => {
    if (path === '/') return pathname === '/';
    return pathname.startsWith(path);
  };

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-slate-200 shadow-[0_-2px_10px_rgba(0,0,0,0.08)] lg:hidden"
      aria-label="Mobile navigation"
    >
      <div className="flex items-center justify-around h-16 px-1">
        {navItems.map(({ name, path, icon: Icon }) => {
          const active = isActive(path);
          return (
            <Link
              key={path}
              to={path}
              className={`flex flex-col items-center justify-center gap-0.5 min-w-0 flex-1 py-1.5 rounded-lg transition-colors ${
                active
                  ? 'text-primary-600'
                  : 'text-slate-400 active:text-primary-500'
              }`}
            >
              <Icon size={22} strokeWidth={active ? 2.5 : 1.8} />
              <span className={`text-[10px] leading-tight ${active ? 'font-semibold' : 'font-medium'}`}>
                {name}
              </span>
            </Link>
          );
        })}
      </div>
      {/* Safe area spacer for devices with home indicator */}
      <div className="h-[env(safe-area-inset-bottom)]" />
    </nav>
  );
}
