import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Users,
  Stethoscope,
  HeartPulse,
  Pill,
  Dumbbell,
  CheckCircle,
  Calendar,
} from 'lucide-react';
import HeroSlider from '../components/HeroSlider';
import LogoSlider from '../components/LogoSlider';
import StatsBar from '../components/StatsBar';
import TestimonialCarousel from '../components/TestimonialCarousel';
import CTASection from '../components/CTASection';
import SEO, { schemas } from '../components/SEO';
import api from '../services/api';

const whyChooseUs = [
  {
    title: 'Comprehensive Coverage',
    description: 'Full-spectrum care for individuals and families.',
    image: 'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=500&q=80',
  },
  {
    title: 'Faith-Based Values',
    description: 'Care guided by compassion, integrity, and dignity.',
    image: 'https://images.unsplash.com/photo-1527613426441-4da17471b66d?w=500&q=80',
  },
  {
    title: 'Nationwide Network',
    description: 'Accredited hospitals and providers across Nigeria.',
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=500&q=80',
  },
  {
    title: 'Family-Centred Care',
    description: 'Plans designed for every family member.',
    image: 'https://images.unsplash.com/photo-1609220136736-443140cffec6?w=500&q=80',
  },
  {
    title: 'Preventive Healthcare',
    description: 'Screenings and education to keep you healthy.',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=500&q=80',
  },
  {
    title: '24/7 Support',
    description: 'Round-the-clock care when you need it most.',
    image: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=500&q=80',
  },
];

const services = [
  {
    icon: Stethoscope,
    title: 'HMO Plans',
    description: 'Health insurance packages for individuals, families, and corporate clients.',
  },
  {
    icon: HeartPulse,
    title: 'Health Checkup',
    description: 'Routine and specialized health screenings for early diagnosis.',
  },
  {
    icon: Pill,
    title: 'Pharmacy Services',
    description: 'Access to partner pharmacies with prescription support.',
  },
  {
    icon: Dumbbell,
    title: 'Wellness Programs',
    description: 'Wellbeing-focused programs including fitness, nutrition, and counseling.',
  },
];

const defaultBlogPosts = [
  {
    slug: 'cancer-prevention-7-simple-habits',
    title: 'Cancer Prevention: 7 Simple Habits That Lower Your Risk',
    excerpt: 'Cancer is one of the world\'s biggest health challenges, but many cases can be prevented through simple lifestyle changes.',
    date: 'February 4, 2026',
    category: 'Health Tips',
    image: 'https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?w=600&q=80',
  },
  {
    slug: 'health-insurance-waiting-periods-nigeria',
    title: 'Health Insurance Waiting Periods Explained In Nigeria',
    excerpt: 'When shopping for health insurance, one of the most important things to understand is the waiting period.',
    date: 'January 27, 2026',
    category: 'Health Tips',
    image: 'https://images.unsplash.com/photo-1584982751601-97dcc096659c?w=600&q=80',
  },
  {
    slug: 'choosing-workout-gear-guide',
    title: 'Choosing Workout Gear: Your Guide to Smart Activewear',
    excerpt: 'Starting a new workout routine is exciting; you\'ve downloaded the apps, set your goals, and now it\'s time to gear up.',
    date: 'January 26, 2026',
    category: 'Health Tips',
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&q=80',
  },
];

const planHighlights = [
  {
    title: 'Individual Plans',
    description: 'Affordable coverage tailored to your personal healthcare needs, from basic to comprehensive.',
    link: '/plans/individual',
    color: 'bg-primary-50 border-primary-200',
    iconColor: 'text-primary-600 bg-primary-100',
  },
  {
    title: 'Student Health Plan',
    description: 'Affordable healthcare solutions designed for students, covering consultations, dental, eye care, and more.',
    link: '/plans/student',
    color: 'bg-secondary-50 border-secondary-200',
    iconColor: 'text-secondary-600 bg-secondary-100',
  },
  {
    title: 'Corporate Plans',
    description: 'Scalable employee healthcare packages designed for organisations that value their workforce.',
    link: '/plans/corporate',
    color: 'bg-accent-50 border-accent-200',
    iconColor: 'text-accent-600 bg-accent-100',
  },
];

export default function Home() {
  const [blogPosts, setBlogPosts] = useState(defaultBlogPosts);
  const [portfolioItems, setPortfolioItems] = useState(whyChooseUs);
  const [brands, setBrands] = useState(null);

  useEffect(() => {
    api.getPortfolioItems()
      .then((data) => {
        if (data && data.length > 0) {
          setPortfolioItems(
            data.map((item) => ({
              title: item.title,
              description: item.description,
              image: item.image_url || 'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=500&q=80',
            }))
          );
        }
      })
      .catch(() => {});

    api.getBrands()
      .then((data) => {
        if (data && data.length > 0) {
          setBrands(data);
        }
      })
      .catch(() => {});

    api.getPublishedPosts()
      .then((data) => {
        if (data.length > 0) {
          setBlogPosts(
            data.slice(0, 3).map((p) => ({
              slug: p.slug,
              title: p.title,
              excerpt: p.excerpt || p.content.substring(0, 150) + '...',
              date: new Date(p.created_at).toLocaleDateString('en-NG', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              }),
              category: p.category,
              image: p.image_url || 'https://images.unsplash.com/photo-1504711434969-e33886168d6c?w=600&q=80',
            }))
          );
        }
      })
      .catch(() => {
        // API unavailable — keep default static posts
      });
  }, []);

  return (
    <>
      <SEO
        title="Affordable Health Insurance Plans in Nigeria"
        description="Salus Trust HMO offers affordable individual, family, student, and corporate health insurance plans in Nigeria. Faith-based, compassionate healthcare for every Nigerian."
        canonical="/"
        jsonLd={schemas.organization}
      />
      {/* Hero Slider */}
      <HeroSlider />

      {/* Logo Slider — partner brands */}
      <LogoSlider brands={brands} />

      {/* Why Salus Trust — image cards with people */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="text-center mb-14">
            <span className="text-primary-600 text-sm font-semibold uppercase tracking-wider">
              Why Choose Us
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4">
              Healthcare Rooted in Compassion and Excellence
            </h2>
            <p className="text-slate-600 max-w-xl mx-auto">
              Quality healthcare that places people at the centre — accessible, affordable, and dignified.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {portfolioItems.map(({ title, description, image }, index) => (
              <div
                key={index}
                className="group relative rounded-2xl overflow-hidden h-[280px] shadow-md hover:shadow-xl transition-all duration-300"
              >
                <img
                  src={image}
                  alt={title}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-900/80 via-primary-900/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-lg font-bold text-white mb-1">{title}</h3>
                  <p className="text-sm text-white/80">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <StatsBar />

      {/* About Preview */}
      <section className="section-padding bg-slate-50">
        <div className="container-max">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-primary-600 text-sm font-semibold uppercase tracking-wider">
                About Salus Trust
              </span>
              <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-6">
                Guided by Faith, Driven by Compassion
              </h2>
              <p className="text-slate-600 mb-6 leading-relaxed">
                Salus Trust Limited envisions a Nigeria where quality healthcare is not a privilege reserved
                for a few, but a fundamental right accessible to all. We are a Catholic faith-based Health
                Maintenance Organisation committed to providing accessible, ethical, and compassionate
                healthcare to every Nigerian.
              </p>

              <div className="space-y-3 mb-8">
                {[
                  'Rooted in Catholic social teaching and human dignity',
                  'Comprehensive care from prevention to recovery',
                  'Ethical medical practices and professional excellence',
                  'Reaching urban centres and underserved communities',
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle size={18} className="text-accent-500 shrink-0" />
                    <span className="text-sm text-slate-700">{item}</span>
                  </div>
                ))}
              </div>

              <Link to="/about" className="btn-primary">
                Learn More About Us
                <ArrowRight size={18} />
              </Link>
            </div>

            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-xl h-[400px] md:h-[512px]">
                <img
                  src="/img10.jpg"
                  alt="Smiling customer support agent at Salus Trust"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-primary-600 text-white rounded-2xl p-6 shadow-xl hidden md:block">
                <p className="text-3xl font-extrabold font-[var(--font-heading)]">10+</p>
                <p className="text-primary-100 text-sm">Years Serving Nigeria</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="text-center mb-14">
            <span className="text-primary-600 text-sm font-semibold uppercase tracking-wider">
              Our Services
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4">
              Comprehensive Healthcare Services
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              From preventive care to post-recovery support, we deliver quality healthcare services designed
              to support individuals at every stage of life.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map(({ icon: Icon, title, description }, index) => (
              <div
                key={index}
                className="text-center p-6 rounded-2xl bg-primary-50 hover:bg-primary-100 transition-all duration-300 group"
              >
                <div className="w-16 h-16 rounded-2xl bg-primary-600 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Icon size={32} className="text-white" />
                </div>
                <h3 className="text-lg font-bold mb-2">{title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Plan Highlights */}
      <section className="section-padding bg-slate-50">
        <div className="container-max">
          <div className="text-center mb-14">
            <span className="text-primary-600 text-sm font-semibold uppercase tracking-wider">
              Our Plans
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4">
              Healthcare Plans for Every Need
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Whether you are an individual, a family, a student, or a corporation — Salus Trust has a plan
              designed for you.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {planHighlights.map(({ title, description, link, color, iconColor }, index) => (
              <Link
                key={index}
                to={link}
                className={`group p-8 rounded-2xl border ${color} hover:shadow-lg transition-all duration-300`}
              >
                <div className={`w-14 h-14 rounded-xl ${iconColor} flex items-center justify-center mb-4`}>
                  <Users size={28} />
                </div>
                <h3 className="text-xl font-bold mb-3">{title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">{description}</p>
                <span className="text-primary-600 font-semibold text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
                  View Plans <ArrowRight size={16} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <TestimonialCarousel />

      {/* Blog Excerpt */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="text-center mb-14">
            <span className="text-primary-600 text-sm font-semibold uppercase tracking-wider">
              Latest News & Articles
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4">
              From the Salus Trust Blog
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <Link
                key={post.slug}
                to={`/blog/${post.slug}`}
                className="group bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-md hover:shadow-xl transition-all duration-300"
              >
                <div className="relative h-[220px] overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute bottom-3 left-3">
                    <span className="bg-primary-600 text-white px-3 py-1 rounded-md text-xs font-semibold uppercase">
                      {post.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 text-xs text-slate-500 mb-3">
                    <Calendar size={14} />
                    {post.date}
                  </div>
                  <h3 className="text-lg font-bold text-slate-800 mb-2 group-hover:text-primary-600 transition-colors leading-snug">
                    {post.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-4 line-clamp-2">
                    {post.excerpt}
                  </p>
                  <span className="text-primary-600 font-semibold text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
                    Read More <ArrowRight size={16} />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link to="/blog" className="btn-secondary text-sm">
              View All Articles
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection
        headline="Your Health, Our Commitment"
        subtext="Join Salus Trust today and experience healthcare rooted in compassion, guided by faith, and committed to your well-being."
        ctaText="Choose a Plan"
        ctaLink="/plans/individual"
        secondaryCta="Contact Us"
        secondaryLink="/contact"
        variant="gradient"
      />
    </>
  );
}
