import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Search } from 'lucide-react';
import { useState, useEffect } from 'react';
import Breadcrumb from '../components/Breadcrumb';
import PageHero from '../components/PageHero';
import SEO from '../components/SEO';
import api from '../services/api';

// Static/default posts (always shown)
const staticPosts = [
  {
    slug: 'cancer-prevention-7-simple-habits',
    title: 'Cancer Prevention: 7 Simple Habits That Lower Your Risk',
    excerpt:
      'Cancer is one of the world\'s biggest health challenges, but many cases can be prevented through simple lifestyle changes. From maintaining a healthy diet to staying active, here are seven evidence-based habits that can significantly reduce your risk.',
    date: 'February 4, 2026',
    category: 'Health Tips',
    image: 'https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?w=600&q=80',
  },
  {
    slug: 'health-insurance-waiting-periods-nigeria',
    title: 'Health Insurance Waiting Periods Explained In Nigeria',
    excerpt:
      'When shopping for health insurance, one of the most important things to understand is the waiting period. This article breaks down what waiting periods are, why they exist, and how they work in the Nigerian health insurance landscape.',
    date: 'January 27, 2026',
    category: 'Health Tips',
    image: 'https://images.unsplash.com/photo-1584982751601-97dcc096659c?w=600&q=80',
  },
  {
    slug: 'choosing-workout-gear-guide',
    title: 'Choosing Workout Gear: Your Guide to Smart Activewear',
    excerpt:
      'Starting a new workout routine is exciting; you\'ve downloaded the apps, set your goals, and now it\'s time to gear up. But with so many options, how do you choose the right activewear that supports your fitness journey?',
    date: 'January 26, 2026',
    category: 'Health Tips',
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&q=80',
  },
  {
    slug: 'understanding-hmo-benefits-nigeria',
    title: 'Understanding Your HMO Benefits in Nigeria',
    excerpt:
      'Many Nigerians are enrolled in HMO plans but don\'t fully understand the range of benefits available to them. This guide walks you through the key services covered by most HMO plans and how to maximise your healthcare coverage.',
    date: 'January 20, 2026',
    category: 'Insurance',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&q=80',
  },
  {
    slug: 'mental-health-matters-workplace',
    title: 'Mental Health Matters: Supporting Wellbeing in the Workplace',
    excerpt:
      'Mental health is an essential part of overall wellness, yet it remains one of the most overlooked aspects of employee healthcare. Learn how organisations can create supportive environments that prioritise mental wellbeing.',
    date: 'January 15, 2026',
    category: 'Wellness',
    image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=600&q=80',
  },
  {
    slug: 'importance-of-regular-health-checkups',
    title: 'The Importance of Regular Health Checkups',
    excerpt:
      'Regular health checkups are a cornerstone of preventive healthcare. Early detection of conditions like hypertension, diabetes, and cancer can significantly improve treatment outcomes and quality of life.',
    date: 'January 10, 2026',
    category: 'Health Tips',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=600&q=80',
  },
];

export default function Blog() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [apiPosts, setApiPosts] = useState([]);

  useEffect(() => {
    api.getPublishedPosts()
      .then((data) => {
        const formatted = data.map((p) => ({
          slug: p.slug,
          title: p.title,
          excerpt: p.excerpt || p.content.substring(0, 180) + '...',
          date: new Date(p.created_at).toLocaleDateString('en-NG', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          }),
          category: p.category,
          image: p.image_url || 'https://images.unsplash.com/photo-1504711434969-e33886168d6c?w=600&q=80',
          fromApi: true,
        }));
        setApiPosts(formatted);
      })
      .catch(() => {
        // API not available — show static posts only
      });
  }, []);

  // Merge API posts first (newest), then static posts (excluding any with matching slugs)
  const staticSlugs = new Set(staticPosts.map((p) => p.slug));
  const apiOnly = apiPosts.filter((p) => !staticSlugs.has(p.slug));
  const allPosts = [...apiOnly, ...staticPosts];

  const categories = ['All', ...new Set(allPosts.map((p) => p.category))];

  const filtered = allPosts.filter((post) => {
    const matchesSearch =
      !searchQuery ||
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'All' || post.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <>
      <SEO
        title="Health Tips & Insurance Articles"
        description="Read health tips, insurance insights, and wellness articles from the Salus Trust HMO team. Stay informed about healthcare in Nigeria."
        canonical="/blog"
      />
      <PageHero
        title="Blog"
        subtitle="Health tips, insurance insights, and wellness articles from the Salus Trust team."
        bgImage="https://images.unsplash.com/photo-1504711434969-e33886168d6c?w=1600&q=80"
      />
      <Breadcrumb items={[{ label: 'Blog' }]} />

      <section className="section-padding bg-white">
        <div className="container-max">
          {/* Search + Filters */}
          <div className="max-w-xl mx-auto mb-10">
            <div className="relative">
              <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search articles..."
                className="w-full pl-12 pr-4 py-4 rounded-xl border border-slate-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-100 outline-none text-sm transition-all"
              />
            </div>
          </div>

          {!searchQuery && (
            <div className="flex flex-wrap justify-center gap-2 mb-10">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-5 py-2.5 rounded-lg text-sm font-medium transition-all cursor-pointer ${
                    activeCategory === cat
                      ? 'bg-primary-600 text-white shadow-md'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}

          {/* Blog Grid */}
          {filtered.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filtered.map((post) => (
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
                    <p className="text-sm text-slate-600 leading-relaxed mb-4 line-clamp-3">
                      {post.excerpt}
                    </p>
                    <span className="text-primary-600 font-semibold text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
                      Read More <ArrowRight size={16} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-slate-500 mb-4">No articles found.</p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory('All');
                }}
                className="text-primary-600 font-medium text-sm hover:underline cursor-pointer"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
