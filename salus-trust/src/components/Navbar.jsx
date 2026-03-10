import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Phone, Mail, MapPin, LogIn } from 'lucide-react';
import { Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const navLinks = [
  { name: 'About Us', path: '/about' },
  { name: 'Find a Provider', path: '/find-provider' },
  {
    name: 'Our Plans',
    key: 'plans',
    children: [
      { name: 'Individual Plans', path: '/plans/individual' },
      { name: 'Student Health Plan', path: '/plans/student' },
      { name: 'Corporate Plans', path: '/plans/corporate' },
    ],
  },
  {
    name: 'Resources',
    key: 'resources',
    children: [
      { name: 'Blog', path: '/blog' },
      { name: 'Portal', path: '#', external: true },
    ],
  },
  { name: 'FAQs', path: '/faqs' },
  { name: 'Contact', path: '/contact' },
];

const socialLinks = [
  { icon: Facebook, href: 'https://www.facebook.com/salustrust' },
  { icon: Twitter, href: 'https://x.com/SALUSTRUST' },
  { icon: Instagram, href: 'https://www.instagram.com/salustrust' },
  { icon: Linkedin, href: 'https://www.linkedin.com/in/salus-trust-limited-a252ab2b0' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const dropdownTimeout = useRef(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setOpenDropdown(null);
  }, [location]);

  const isActive = (path) => location.pathname === path;
  const isDropdownActive = (key) => {
    if (key === 'plans') return location.pathname.startsWith('/plans');
    if (key === 'resources') return location.pathname.startsWith('/blog');
    return false;
  };

  const handleDropdownEnter = (key) => {
    clearTimeout(dropdownTimeout.current);
    setOpenDropdown(key);
  };
  const handleDropdownLeave = () => {
    dropdownTimeout.current = setTimeout(() => setOpenDropdown(null), 150);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50">
      {/* Top bar — desktop only */}
      <div className="bg-primary-700 text-white text-xs py-2 px-4 hidden md:block">
        <div className="mx-auto px-4 lg:px-10 xl:px-16 flex justify-between items-center">
          <div className="flex items-center gap-5">
            <span className="flex items-center gap-1.5">
              <MapPin size={13} />
              6/7 Force Road, Opposite TBS, Lagos Island, Lagos
            </span>
            <span className="flex items-center gap-1.5">
              <Mail size={13} />
              info@salustrustng.com
            </span>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/faqs" className="hover:text-primary-200 transition-colors font-medium">
              FAQs
            </Link>
            <Link to="/admin/login" className="hover:text-primary-200 transition-colors font-medium flex items-center gap-1">
              <LogIn size={12} />
              Admin
            </Link>
            <div className="flex items-center gap-2.5 ml-2">
              {socialLinks.map(({ icon: Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  className="hover:text-primary-200 transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main nav bar */}
      <div
        className={`bg-white transition-all duration-300 ${
          scrolled ? 'shadow-lg' : 'shadow-sm'
        }`}
      >
        <div className="mx-auto px-4 lg:px-10 xl:px-16">
          <div className="flex items-center justify-center lg:justify-between h-16 md:h-[70px]">
            {/* Logo */}
            <Link to="/" className="shrink-0 max-w-[140px] md:max-w-[180px]">
              <img
                src="/salus-logo.png"
                alt="Salus Trust HMO"
                className="h-10 md:h-14 w-auto object-contain"
              />
            </Link>

            {/* Desktop Links — centered in pill container */}
            <div className="hidden lg:flex items-center bg-slate-50 rounded-full px-2 py-1.5">
              {navLinks.map((link) =>
                link.children ? (
                  <div
                    key={link.key}
                    className="relative"
                    onMouseEnter={() => handleDropdownEnter(link.key)}
                    onMouseLeave={handleDropdownLeave}
                  >
                    <button
                      aria-expanded={openDropdown === link.key}
                      aria-haspopup="true"
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setOpenDropdown(openDropdown === link.key ? null : link.key);
                        } else if (e.key === 'Escape') {
                          setOpenDropdown(null);
                        }
                      }}
                      className={`px-3.5 py-2 rounded-full text-sm font-medium flex items-center gap-1 transition-colors cursor-pointer ${
                        isDropdownActive(link.key)
                          ? 'text-primary-600 bg-white shadow-sm'
                          : 'text-slate-700 hover:text-primary-600 hover:bg-white'
                      }`}
                    >
                      {link.name}
                      <ChevronDown size={15} aria-hidden="true" className={`transition-transform ${openDropdown === link.key ? 'rotate-180' : ''}`} />
                    </button>
                    {openDropdown === link.key && (
                      <div
                        className="absolute top-full left-0 pt-1 z-50"
                        onMouseEnter={() => handleDropdownEnter(link.key)}
                        onMouseLeave={handleDropdownLeave}
                      >
                        <div className="bg-white rounded-xl shadow-xl border border-slate-100 py-2 min-w-[210px] animate-fade-in-up">
                          {link.children.map((child) =>
                            child.external ? (
                              <a
                                key={child.name}
                                href={child.path}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block px-5 py-2.5 text-sm text-slate-700 hover:text-primary-600 hover:bg-primary-50 transition-colors"
                              >
                                {child.name}
                              </a>
                            ) : (
                              <Link
                                key={child.path}
                                to={child.path}
                                className={`block px-5 py-2.5 text-sm transition-colors ${
                                  isActive(child.path)
                                    ? 'text-primary-600 bg-primary-50 font-medium'
                                    : 'text-slate-700 hover:text-primary-600 hover:bg-primary-50'
                                }`}
                              >
                                {child.name}
                              </Link>
                            )
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`px-3.5 py-2 rounded-full text-sm font-medium transition-colors ${
                      isActive(link.path)
                        ? 'text-primary-600 bg-white shadow-sm'
                        : 'text-slate-700 hover:text-primary-600 hover:bg-white'
                    }`}
                  >
                    {link.name}
                  </Link>
                )
              )}
            </div>

            {/* Right side — Buy a Plan CTA + phone (desktop) */}
            <div className="hidden lg:flex items-center gap-4">
              <Link
                to="/plans/individual"
                className="bg-primary-600 text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-primary-700 transition-all shadow-md cursor-pointer"
              >
                Buy a Plan
              </Link>
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-full bg-accent-50 flex items-center justify-center">
                  <Phone size={18} className="text-accent-600" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-800 leading-tight">+234 805 227 2587</p>
                  <p className="text-[11px] text-slate-500 leading-tight">Contact Centre Support</p>
                </div>
              </div>
              <Link
                to="/admin/login"
                className="flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-primary-600 transition-colors border border-slate-200 px-3 py-2 rounded-lg hover:border-primary-300"
              >
                <LogIn size={14} />
                Admin
              </Link>
            </div>

            {/* Mobile: show logo only, navigation handled by MobileBottomNav */}
          </div>
        </div>
      </div>

    </nav>
  );
}
