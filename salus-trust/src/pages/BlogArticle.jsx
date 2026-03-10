import { useParams, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { ArrowLeft, Calendar, Tag, ArrowRight } from 'lucide-react';
import Breadcrumb from '../components/Breadcrumb';
import SEO, { schemas } from '../components/SEO';
import api from '../services/api';

const staticArticles = {
  'cancer-prevention-7-simple-habits': {
    title: 'Cancer Prevention: 7 Simple Habits That Lower Your Risk',
    date: 'February 4, 2026',
    category: 'Health Tips',
    image: 'https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?w=1200&q=80',
    content: [
      'Cancer is one of the world\'s biggest health challenges, affecting millions of people every year. While not all cancers are preventable, research shows that a significant number of cases are linked to lifestyle factors that we can control.',
      'Here are seven evidence-based habits that can help lower your risk:',
      '**1. Maintain a Healthy Diet**\nEating a balanced diet rich in fruits, vegetables, whole grains, and lean proteins can help protect against many types of cancer. Limit processed foods, red meat, and sugary drinks. Focus on colourful, plant-based foods that are rich in antioxidants and phytochemicals.',
      '**2. Stay Physically Active**\nRegular physical activity — at least 150 minutes of moderate exercise per week — has been shown to reduce the risk of several cancers, including breast, colon, and lung cancer. Find activities you enjoy and make them a regular part of your routine.',
      '**3. Avoid Tobacco in All Forms**\nSmoking and tobacco use are the leading preventable causes of cancer worldwide. Quitting smoking at any age can significantly reduce your cancer risk. Avoid secondhand smoke exposure as well.',
      '**4. Protect Your Skin from the Sun**\nExcessive sun exposure increases the risk of skin cancer. Use sunscreen with SPF 30 or higher, wear protective clothing, and avoid prolonged sun exposure, especially during peak hours.',
      '**5. Limit Alcohol Consumption**\nEven moderate alcohol consumption has been linked to increased cancer risk. If you choose to drink, limit intake to no more than one drink per day for women and two for men.',
      '**6. Get Regular Screenings**\nEarly detection through regular health screenings can catch cancer in its earliest, most treatable stages. Talk to your healthcare provider about which screenings are appropriate for your age and risk factors.',
      '**7. Maintain a Healthy Weight**\nObesity is linked to an increased risk of many types of cancer. Maintaining a healthy weight through diet and exercise is one of the most important things you can do for cancer prevention.',
      'At Salus Trust, we believe in the power of preventive healthcare. Our plans include coverage for routine screenings and wellness programmes designed to help you stay ahead of illness. Contact us today to learn how our HMO plans can support your health journey.',
    ],
  },
  'health-insurance-waiting-periods-nigeria': {
    title: 'Health Insurance Waiting Periods Explained In Nigeria',
    date: 'January 27, 2026',
    category: 'Health Tips',
    image: 'https://images.unsplash.com/photo-1584982751601-97dcc096659c?w=1200&q=80',
    content: [
      'When shopping for health insurance in Nigeria, one of the most important concepts to understand is the waiting period. This is the time between when your policy starts and when certain benefits become available.',
      '**What Is a Waiting Period?**\nA waiting period is a specified duration after enrolment during which certain medical services or treatments are not covered by your health insurance plan. This is a standard practice across the insurance industry worldwide.',
      '**Why Do Waiting Periods Exist?**\nWaiting periods serve an important purpose in the health insurance ecosystem. They help prevent adverse selection — a situation where individuals only purchase insurance when they know they need expensive medical care. Without waiting periods, the cost of health insurance would be significantly higher for everyone.',
      '**Common Waiting Periods in Nigeria**\nMost HMO plans in Nigeria have the following waiting periods:\n- General consultations: Usually no waiting period\n- Specialist care: 30-90 days\n- Maternity care: 9-12 months\n- Pre-existing conditions: 6-12 months\n- Major surgery: 3-6 months',
      '**How Salus Trust Handles Waiting Periods**\nAt Salus Trust, we strive to make healthcare accessible as quickly as possible. Our plans offer immediate access to general consultations and emergency care from day one. We maintain transparent communication about any applicable waiting periods so there are no surprises.',
      '**Tips for Navigating Waiting Periods**\n- Enrol early — don\'t wait until you\'re sick to get coverage\n- Read your policy documents carefully\n- Ask questions about specific conditions or treatments\n- Consider upgrading your plan for shorter waiting periods\n- Maintain continuous coverage to avoid resetting waiting periods',
      'Understanding waiting periods helps you make informed decisions about your health insurance. If you have questions about our plans or waiting periods, our team is always ready to help.',
    ],
  },
  'choosing-workout-gear-guide': {
    title: 'Choosing Workout Gear: Your Guide to Smart Activewear',
    date: 'January 26, 2026',
    category: 'Health Tips',
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1200&q=80',
    content: [
      'Starting a new workout routine is exciting — you\'ve downloaded the apps, set your goals, and now it\'s time to gear up. But with so many activewear options available, how do you choose the right gear that actually supports your fitness journey?',
      '**Prioritise Comfort and Fit**\nThe most important factor in choosing workout gear is how it feels on your body. Clothing that\'s too tight can restrict movement, while loose-fitting garments may get in the way during exercises. Look for activewear that offers a comfortable, flexible fit.',
      '**Choose Moisture-Wicking Fabrics**\nCotton may be comfortable for everyday wear, but it absorbs sweat and becomes heavy during workouts. Instead, opt for moisture-wicking synthetic fabrics like polyester, nylon, or specialised athletic blends that keep you dry and comfortable.',
      '**Invest in Proper Footwear**\nYour shoes are arguably the most important piece of workout gear. Choose footwear designed for your specific activity — running shoes for jogging, cross-trainers for gym workouts, and sport-specific shoes for activities like basketball or tennis.',
      '**Consider Your Workout Environment**\nOutdoor workouts require different gear than indoor sessions. If you exercise outdoors, consider UV-protective clothing, reflective elements for visibility, and layers for temperature changes.',
      '**Don\'t Forget Supportive Undergarments**\nProper support during physical activity is essential for comfort and preventing injury. Invest in high-quality sports bras and supportive underwear designed for athletic performance.',
      '**Budget Wisely**\nYou don\'t need to spend a fortune on workout gear. Focus your budget on quality footwear and a few versatile pieces that can be mixed and matched. Sale seasons are great times to stock up on activewear essentials.',
      'Remember, the best workout gear is the kind that makes you feel confident and comfortable enough to show up consistently. At Salus Trust, our wellness programmes support your fitness journey with guidance on nutrition, exercise, and overall wellbeing.',
    ],
  },
  'understanding-hmo-benefits-nigeria': {
    title: 'Understanding Your HMO Benefits in Nigeria',
    date: 'January 20, 2026',
    category: 'Insurance',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200&q=80',
    content: [
      'Many Nigerians are enrolled in HMO plans but don\'t fully understand the range of benefits available to them. Knowing your benefits can help you get the most out of your healthcare coverage.',
      '**What Does an HMO Cover?**\nHealth Maintenance Organisations in Nigeria typically cover a wide range of medical services including general consultations, specialist care, laboratory tests, prescription medications, hospital admissions, dental care, eye care, and maternity services.',
      '**How to Access Your Benefits**\nTo use your HMO benefits, simply visit an accredited healthcare provider within your plan\'s network. Present your HMO ID card, and the provider will verify your coverage. Most services are cashless — meaning you won\'t need to pay out of pocket at the point of care.',
      '**Understanding Your Plan Tier**\nMost HMOs, including Salus Trust, offer multiple plan tiers with varying levels of coverage. Higher-tier plans typically offer more extensive benefits, access to a wider network of providers, and higher coverage limits.',
      '**Maximising Your Coverage**\nTo get the most from your HMO plan, schedule regular health checkups, use preventive care services, ask about wellness programmes, and don\'t hesitate to seek specialist care when needed. Prevention is always better — and less expensive — than treatment.',
      'At Salus Trust, we are committed to making healthcare accessible and transparent. If you have questions about your coverage or need help understanding your plan benefits, our customer support team is available to assist you.',
    ],
  },
  'mental-health-matters-workplace': {
    title: 'Mental Health Matters: Supporting Wellbeing in the Workplace',
    date: 'January 15, 2026',
    category: 'Wellness',
    image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=1200&q=80',
    content: [
      'Mental health is an essential part of overall wellness, yet it remains one of the most overlooked aspects of employee healthcare in Nigeria. As workplaces become more demanding, organisations have a responsibility to create environments that support mental wellbeing.',
      '**The Cost of Ignoring Mental Health**\nPoor mental health in the workplace leads to reduced productivity, increased absenteeism, higher turnover rates, and greater healthcare costs. The World Health Organisation estimates that depression and anxiety cost the global economy $1 trillion per year in lost productivity.',
      '**Signs of Workplace Mental Health Issues**\nLook out for persistent fatigue, difficulty concentrating, withdrawal from colleagues, decreased performance, frequent absences, and changes in mood or behaviour. Early intervention can make a significant difference.',
      '**What Organisations Can Do**\nCreate open communication channels where employees feel safe discussing mental health. Offer Employee Assistance Programmes (EAPs), flexible work arrangements, and regular wellness activities. Training managers to recognise and respond to mental health concerns is also crucial.',
      '**The Role of HMO Coverage**\nComprehensive HMO plans that include mental health services — such as counselling and psychiatric care — are essential for supporting employee wellbeing. At Salus Trust, our wellness programmes include counselling services and mental health support.',
      'Investing in mental health is not just the right thing to do — it\'s good business. Organisations that prioritise employee wellbeing see improved morale, higher productivity, and better retention rates.',
    ],
  },
  'importance-of-regular-health-checkups': {
    title: 'The Importance of Regular Health Checkups',
    date: 'January 10, 2026',
    category: 'Health Tips',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=1200&q=80',
    content: [
      'Regular health checkups are a cornerstone of preventive healthcare. While many people only visit the doctor when they feel unwell, routine examinations can detect potential health issues before they become serious problems.',
      '**Why Regular Checkups Matter**\nMany serious health conditions — including hypertension, diabetes, and certain cancers — often develop without noticeable symptoms in their early stages. Regular checkups allow healthcare providers to catch these conditions early, when treatment is most effective.',
      '**What to Expect During a Health Checkup**\nA typical health checkup may include blood pressure measurement, blood tests (including cholesterol and blood sugar levels), body mass index (BMI) assessment, vision and hearing tests, and cancer screenings appropriate for your age and gender.',
      '**How Often Should You Get Checked?**\nThe frequency of health checkups depends on your age, health history, and risk factors. As a general guide, adults under 40 should have a checkup every 2-3 years, while those over 40 should aim for annual examinations.',
      '**Salus Trust and Preventive Care**\nAt Salus Trust, we believe in the power of prevention. Our health plans include coverage for routine medical screenings and annual checkups, making it easy for enrollees to stay on top of their health. Our Gold and Platinum individual plans include annual medical examinations as standard.',
      'Don\'t wait until something feels wrong. Schedule your next health checkup today and take a proactive step towards better health.',
    ],
  },
};

const staticSlugs = Object.keys(staticArticles);

export default function BlogArticle() {
  const { slug } = useParams();
  const [article, setArticle] = useState(staticArticles[slug] || null);
  const [loading, setLoading] = useState(!staticArticles[slug]);
  const [relatedPosts, setRelatedPosts] = useState([]);

  // Fetch from API if not a static article
  useEffect(() => {
    if (!staticArticles[slug]) {
      setLoading(true);
      api.getPost(slug)
        .then((data) => {
          setArticle({
            title: data.title,
            date: new Date(data.created_at).toLocaleDateString('en-NG', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            }),
            category: data.category,
            image: data.image_url || 'https://images.unsplash.com/photo-1504711434969-e33886168d6c?w=1200&q=80',
            content: data.content.split('\n\n'),
          });
        })
        .catch(() => {
          setArticle(null);
        })
        .finally(() => setLoading(false));
    } else {
      setArticle(staticArticles[slug]);
      setLoading(false);
    }
  }, [slug]);

  // Build related articles from static ones
  useEffect(() => {
    const related = staticSlugs.filter((s) => s !== slug).slice(0, 3);
    setRelatedPosts(related.map((s) => ({ slug: s, ...staticArticles[s] })));
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin" />
      </div>
    );
  }

  if (!article) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Article Not Found</h2>
          <p className="text-slate-600 mb-6">The article you are looking for does not exist.</p>
          <Link to="/blog" className="btn-primary text-sm">
            <ArrowLeft size={16} />
            Back to Blog
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <SEO
        title={article.meta_title || article.title}
        description={article.meta_description || article.excerpt || (Array.isArray(article.content) ? article.content[0]?.substring(0, 160) : (article.content || '').substring(0, 160))}
        canonical={`/blog/${slug}`}
        type="article"
        image={article.image || article.image_url}
        jsonLd={schemas.article({
          title: article.title,
          image: article.image || article.image_url,
          date: article.date || article.created_at,
          excerpt: article.excerpt || '',
        })}
      />
      {/* Hero Image */}
      <div className="relative h-[300px] md:h-[400px]">
        <img
          src={article.image}
          alt={article.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary-900/70 via-primary-900/30 to-transparent" />
      </div>

      <Breadcrumb items={[{ label: 'Blog', path: '/blog' }, { label: article.title }]} />

      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="max-w-3xl mx-auto">
            {/* Meta */}
            <div className="flex items-center gap-4 mb-6">
              <span className="bg-primary-600 text-white px-3 py-1 rounded-md text-xs font-semibold uppercase flex items-center gap-1">
                <Tag size={12} />
                {article.category}
              </span>
              <span className="flex items-center gap-1.5 text-sm text-slate-500">
                <Calendar size={14} />
                {article.date}
              </span>
            </div>

            {/* Title */}
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-8 leading-tight font-[var(--font-heading)]">
              {article.title}
            </h1>

            {/* Content */}
            <div className="prose-custom space-y-5">
              {article.content.map((paragraph, i) => {
                // Handle bold headers in markdown-like format
                if (paragraph.startsWith('**')) {
                  const parts = paragraph.split('\n');
                  const header = parts[0].replace(/\*\*/g, '');
                  const body = parts.slice(1).join('\n');
                  return (
                    <div key={i}>
                      <h3 className="text-xl font-bold text-slate-800 mt-8 mb-3">{header}</h3>
                      {body && (
                        <p className="text-slate-600 leading-relaxed whitespace-pre-line">{body}</p>
                      )}
                    </div>
                  );
                }
                return (
                  <p key={i} className="text-slate-600 leading-relaxed">
                    {paragraph}
                  </p>
                );
              })}
            </div>

            {/* Back to Blog */}
            <div className="mt-12 pt-8 border-t border-slate-200">
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 text-primary-600 font-semibold text-sm hover:gap-3 transition-all"
              >
                <ArrowLeft size={16} />
                Back to All Articles
              </Link>
            </div>
          </div>

          {/* Related Articles */}
          {relatedPosts.length > 0 && (
            <div className="mt-16">
              <h2 className="text-2xl font-bold mb-8 text-center">More Articles</h2>
              <div className="grid md:grid-cols-3 gap-8">
                {relatedPosts.map((post) => (
                  <Link
                    key={post.slug}
                    to={`/blog/${post.slug}`}
                    className="group bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-md hover:shadow-xl transition-all duration-300"
                  >
                    <div className="relative h-[180px] overflow-hidden">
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
                    <div className="p-5">
                      <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                        <Calendar size={12} />
                        {post.date}
                      </div>
                      <h3 className="text-base font-bold text-slate-800 group-hover:text-primary-600 transition-colors leading-snug mb-2">
                        {post.title}
                      </h3>
                      <span className="text-primary-600 font-semibold text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
                        Read More <ArrowRight size={14} />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
