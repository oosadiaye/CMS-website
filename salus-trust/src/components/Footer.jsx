import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import Toast from './Toast';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [toast, setToast] = useState(null);

  const handleNewsletter = (e) => {
    e.preventDefault();
    if (email) {
      setToast({ message: 'Thank you for subscribing to our newsletter!', type: 'success' });
      setEmail('');
    }
  };

  return (
    <footer className="bg-primary-900 text-white">
      {/* Newsletter CTA */}
      <div className="bg-primary-700">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-bold text-white mb-1 font-[var(--font-heading)]">
                Stay Updated with Salus Trust
              </h3>
              <p className="text-primary-200 text-sm">
                Get health tips, plan updates, and news delivered to your inbox.
              </p>
            </div>
            <form onSubmit={handleNewsletter} className="flex w-full md:w-auto gap-2" aria-label="Newsletter subscription">
              <label htmlFor="newsletter-email" className="sr-only">Email address</label>
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="px-4 py-3 rounded-lg bg-primary-800 border border-primary-600 text-white placeholder-primary-300 focus:outline-none focus:ring-2 focus:ring-secondary-400 w-full md:w-72 text-sm"
                required
              />
              <button type="submit" className="btn-accent whitespace-nowrap text-sm">
                Subscribe
                <ArrowRight size={16} />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="mb-4">
              <img
                src="/salus-logo.png"
                alt="Salus Trust HMO"
                className="h-12 w-auto brightness-0 invert"
              />
            </div>
            <p className="text-primary-200 text-sm leading-relaxed mb-4">
              Compassionate, faith-based healthcare solutions across Nigeria.
            </p>
            <div className="flex gap-3">
              {[
                { icon: Facebook, href: 'https://www.facebook.com/salustrust' },
                { icon: Twitter, href: 'https://x.com/SALUSTRUST' },
                { icon: Instagram, href: 'https://www.instagram.com/salustrust' },
                { icon: Linkedin, href: 'https://www.linkedin.com/in/salus-trust-limited-a252ab2b0' },
              ].map(({ icon: Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  className="w-9 h-9 rounded-lg bg-primary-800 flex items-center justify-center hover:bg-primary-600 transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4 font-[var(--font-heading)]">Quick Links</h4>
            <ul className="space-y-2.5">
              {[
                { name: 'Home', path: '/' },
                { name: 'About Us', path: '/about' },
                { name: 'Individual Plans', path: '/plans/individual' },
                { name: 'Student Health Plan', path: '/plans/student' },
                { name: 'Corporate Plans', path: '/plans/corporate' },
                { name: 'Find a Provider', path: '/find-provider' },
                { name: 'Blog', path: '/blog' },
                { name: 'FAQs', path: '/faqs' },
                { name: 'Contact Us', path: '/contact' },
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-primary-200 hover:text-white text-sm transition-colors flex items-center gap-1.5"
                  >
                    <ArrowRight size={12} />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-4 font-[var(--font-heading)]">Our Services</h4>
            <ul className="space-y-2.5">
              {[
                'HMO Plans',
                'Health Checkup',
                'Pharmacy Services',
                'Wellness Programs',
              ].map((service) => (
                <li key={service}>
                  <span className="text-primary-200 text-sm flex items-center gap-1.5">
                    <ArrowRight size={12} />
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4 font-[var(--font-heading)]">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-primary-200 text-sm">
                <MapPin size={18} className="text-secondary-400 shrink-0 mt-0.5" />
                <span>NO 6/7 Force Road, Opposite TBS, Lagos Island, Lagos</span>
              </li>
              <li>
                <a href="tel:+2348113898231" className="flex items-start gap-3 text-primary-200 text-sm hover:text-white transition-colors">
                  <Phone size={18} className="text-secondary-400 shrink-0 mt-0.5" />
                  <span>+234 811 389 8231</span>
                </a>
              </li>
              <li>
                <a href="tel:+2348052272587" className="flex items-start gap-3 text-primary-200 text-sm hover:text-white transition-colors">
                  <Phone size={18} className="text-secondary-400 shrink-0 mt-0.5" />
                  <span>+234 805 227 2587</span>
                </a>
              </li>
              <li>
                <a href="mailto:info@salustrustng.com" className="flex items-start gap-3 text-primary-200 text-sm hover:text-white transition-colors">
                  <Mail size={18} className="text-secondary-400 shrink-0 mt-0.5" />
                  <span>info@salustrustng.com</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary-800">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-5 flex flex-col md:flex-row items-center justify-between gap-2">
          <p className="text-primary-300 text-sm">
            &copy; {new Date().getFullYear()} Salus Trust Limited. All rights reserved.
          </p>
          <p className="text-primary-400 text-xs">
            Designed by{' '}
            <a
              href="https://dpluxtech.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary-200 hover:text-white transition-colors font-medium"
            >
              Dplux Agency
            </a>
          </p>
        </div>
      </div>

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </footer>
  );
}
