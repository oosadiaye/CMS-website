import { Link } from "react-router-dom";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
} from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { useSettings } from "@/hooks/use-settings";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Our Services", href: "/services" },
  { label: "Blog", href: "/blog" },
  { label: "Track Shipment", href: "/tracking" },
  { label: "Contact Us", href: "/contact" },
];

const serviceLinks = [
  "Nigeria to UK, USA & Canada",
  "Air & Sea Freight",
  "Frozen Shipments",
  "DHL Express",
  "Customs Clearance",
  "Haulage & Warehousing",
];

export function Footer() {
  const { settings } = useSettings();

  const address = settings.address || "4, Aremu Lawal Street, OFF Funsho Owoyemi, Jankara, Ahmadiya, Ojokoro, Lagos, Nigeria";
  const email = settings.email || "info@nimtimlogistics.com";
  const businessHours = settings.business_hours || "Mon – Fri: 8:00 AM – 6:00 PM (WAT)";

  let phones: string[] = ["+2348060757237", "+2348154702424"];
  if (settings.phones) {
    try {
      const parsed = JSON.parse(settings.phones);
      if (Array.isArray(parsed) && parsed.length > 0) phones = parsed;
    } catch {}
  }

  const socialLinks = [
    { icon: Facebook, label: "Facebook", href: settings.social_facebook || "#" },
    { icon: Twitter, label: "Twitter", href: settings.social_twitter || "#" },
    { icon: Instagram, label: "Instagram", href: settings.social_instagram || "https://www.instagram.com/nimtimgloballogistics/" },
    { icon: Linkedin, label: "LinkedIn", href: settings.social_linkedin || "#" },
  ];

  return (
    <footer className="bg-nimtim-navy text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Company Info */}
          <div>
            <Link to="/" className="mb-4 inline-block">
              <img
                src="/logo.jpeg"
                alt="Nimtim Global Logistics"
                className="h-12 w-auto"
                style={{
                  filter: "grayscale(1) invert(1) brightness(5)",
                  mixBlendMode: "screen",
                }}
              />
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-white/70">
              Nimtim Global Logistics is Nigeria's trusted partner for
              international shipping, freight forwarding, and customs clearance.
              We connect businesses and individuals to the world.
            </p>
            <div className="mt-5 flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex size-9 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-nimtim-grey"
                >
                  <social.icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-nimtim-grey">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-sm text-white/70 transition-colors hover:text-nimtim-grey"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-nimtim-grey">
              Our Services
            </h3>
            <ul className="space-y-2">
              {serviceLinks.map((service) => (
                <li key={service}>
                  <Link
                    to="/services"
                    className="text-sm text-white/70 transition-colors hover:text-nimtim-grey"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-nimtim-grey">
              Contact Us
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-nimtim-grey" />
                <span className="text-sm text-white/70">{address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="size-4 shrink-0 text-nimtim-grey" />
                <div className="space-y-1">
                  {phones.map((p) => (
                    <a
                      key={p}
                      href={`tel:${p}`}
                      className="block text-sm text-white/70 hover:text-nimtim-grey"
                    >
                      {p}
                    </a>
                  ))}
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="size-4 shrink-0 text-nimtim-grey" />
                <a
                  href={`mailto:${email}`}
                  className="text-sm text-white/70 hover:text-nimtim-grey"
                >
                  {email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="size-4 shrink-0 text-nimtim-grey" />
                <span className="text-sm text-white/70">{businessHours}</span>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="my-8 bg-white/10" />

        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-xs text-white/50">
            &copy; {new Date().getFullYear()} Nimtim Global Logistics. All
            rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-xs text-white/50 hover:text-white/70">
              Privacy Policy
            </a>
            <a href="#" className="text-xs text-white/50 hover:text-white/70">
              Terms of Service
            </a>
            <Link to="/admin" className="text-xs text-white/50 hover:text-white/70">
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
