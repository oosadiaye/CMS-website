import { useState, useEffect } from 'react';
import { Search } from 'lucide-react';
import Breadcrumb from '../components/Breadcrumb';
import PageHero from '../components/PageHero';
import Accordion from '../components/Accordion';
import CTASection from '../components/CTASection';
import SEO, { schemas } from '../components/SEO';
import api from '../services/api';

const staticFaqCategories = [
  {
    name: 'General',
    faqs: [
      {
        question: 'What is Salus Trust?',
        answer:
          'Salus Trust is a Catholic faith-based Health Maintenance Organisation (HMO) committed to providing accessible, ethical, and compassionate healthcare to every Nigerian. We deliver comprehensive healthcare solutions through a trusted network of diocesan, private, and accredited providers nationwide.',
      },
      {
        question: 'What makes Salus Trust different from other HMOs?',
        answer:
          'Salus Trust is rooted in Catholic social teaching and upholds the dignity and sanctity of every human life. Our approach to healthcare is holistic — addressing physical, emotional, and social well-being. We partner with faith-based and diocesan hospitals alongside private providers, ensuring ethical medical practices and patient-centred care that goes beyond treatment to encompass prevention and recovery.',
      },
      {
        question: 'Is Salus Trust only for Catholics?',
        answer:
          'No. While Salus Trust is rooted in Catholic values, our healthcare services are available to all Nigerians regardless of religion, ethnicity, or background. We believe healthcare is a fundamental right for everyone.',
      },
      {
        question: 'Where does Salus Trust operate?',
        answer:
          'Salus Trust operates nationwide across Nigeria. Through our expanding network of diocesan, private, and accredited healthcare providers, we serve both urban centres and underserved communities — ensuring that no individual is left behind due to geography.',
      },
    ],
  },
  {
    name: 'Plans & Enrolment',
    faqs: [
      {
        question: 'What types of plans does Salus Trust offer?',
        answer:
          'We offer three categories of plans: Individual & Family Plans (for personal and family coverage), Student Health Plans (for students in educational institutions), and Corporate Plans (for organisations and businesses). Each category features multiple tiers with increasing levels of benefits.',
      },
      {
        question: 'How do I enrol in a Salus Trust plan?',
        answer:
          'You can enrol by contacting our team via phone, email, or the contact form on our website. Our enrolment team will guide you through the process, help you select the right plan, and complete your registration. You will receive your Salus Trust member ID once your enrolment is confirmed.',
      },
      {
        question: 'Can I add family members to my plan?',
        answer:
          'Yes. Individual plan holders can add their spouse and dependants at discounted household rates. Our Individual & Family Plans offer options for up to 6 persons per household at competitive pricing.',
      },
      {
        question: 'Can I upgrade or change my plan?',
        answer:
          'Yes. You can upgrade your plan at any time during your coverage period. Downgrades are typically processed at renewal. Contact your account manager or our customer support team to discuss your options.',
      },
      {
        question: 'How does the Student Health Plan work?',
        answer:
          'Our Student Health Plan is designed for students in educational institutions. It covers general consultations, dental and eye care, surgery, emergency care, and more. Schools can choose between the Green Plus Medium Plan (₦15,000/student/year) and the Green Plus Premium Plan (₦18,000/student/year). Contact our team for enrolment.',
      },
    ],
  },
  {
    name: 'Coverage & Benefits',
    faqs: [
      {
        question: 'What does a typical Salus Trust plan cover?',
        answer:
          'Depending on the plan tier, coverage may include general outpatient consultations, laboratory investigations, prescription medications, specialist consultations, maternity care, dental and optical services, emergency care, surgical procedures, mental health services, and annual health screenings. Each tier builds on the benefits of the one below it.',
      },
      {
        question: 'Are pre-existing conditions covered?',
        answer:
          'Coverage for pre-existing conditions varies by plan and is subject to a waiting period. Our enrolment team will discuss your specific circumstances and advise on the best plan for your needs. We are committed to making healthcare accessible while maintaining the sustainability of our plans.',
      },
      {
        question: 'How does emergency care work?',
        answer:
          'In an emergency, visit the nearest Salus Trust network hospital and present your member ID. Emergency care is covered up to the annual limit specified in your plan. If a network hospital is not accessible, visit the nearest facility and contact our 24/7 support line for authorisation.',
      },
      {
        question: 'Is maternity care included?',
        answer:
          'Maternity care is included in Silver and Gold plans across all categories. Coverage includes antenatal care, delivery, and postnatal care. The Gold plan offers a comprehensive maternity package with additional benefits. Maternity care is subject to a waiting period for new enrollees.',
      },
    ],
  },
  {
    name: 'Provider Network',
    faqs: [
      {
        question: 'How do I find a Salus Trust network hospital?',
        answer:
          'You can contact our customer support team for a list of accredited hospitals in your area. We are also developing an online provider directory that will be available on our website soon. Our network includes diocesan hospitals, private clinics, and faith-based healthcare facilities across Nigeria.',
      },
      {
        question: 'Can I use any hospital?',
        answer:
          'For planned care, you should use hospitals within the Salus Trust network to enjoy cashless treatment. In emergencies, you may visit any hospital and contact our 24/7 line for authorisation. Out-of-network claims may be subject to reimbursement policies.',
      },
      {
        question: 'What types of hospitals are in the Salus Trust network?',
        answer:
          'Our network includes diocesan hospitals, private healthcare facilities, and accredited faith-based medical centres. All network providers meet our quality standards and share our commitment to ethical, patient-centred care.',
      },
    ],
  },
];

export default function FAQs() {
  const [faqCategories, setFaqCategories] = useState(staticFaqCategories);
  const [activeCategory, setActiveCategory] = useState('General');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    api.getFaqs()
      .then((data) => {
        if (data && data.length > 0) {
          const grouped = {};
          data.forEach((faq) => {
            const cat = faq.category || 'General';
            if (!grouped[cat]) grouped[cat] = [];
            grouped[cat].push({ question: faq.question, answer: faq.answer });
          });
          const categories = Object.entries(grouped).map(([name, faqs]) => ({ name, faqs }));
          if (categories.length > 0) {
            setFaqCategories(categories);
            if (!categories.find((c) => c.name === activeCategory)) {
              setActiveCategory(categories[0].name);
            }
          }
        }
      })
      .catch(() => {});
  }, []);

  const activeFaqs = faqCategories.find((cat) => cat.name === activeCategory)?.faqs || [];

  const filteredFaqs = searchQuery
    ? faqCategories.flatMap((cat) =>
        cat.faqs.filter(
          (faq) =>
            faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
            faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
        )
      )
    : activeFaqs;

  return (
    <>
      <SEO
        title="FAQs - Health Insurance Questions Answered"
        description="Find answers to frequently asked questions about Salus Trust HMO plans, coverage, enrolment, claims, and healthcare services in Nigeria."
        canonical="/faqs"
        jsonLd={schemas.faqPage(filteredFaqs)}
      />
      <PageHero
        title="Frequently Asked Questions"
        subtitle="Find answers to common questions about Salus Trust, our plans, coverage, and how to get started."
        bgImage="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1600&q=80"
      />
      <Breadcrumb items={[{ label: 'FAQs' }]} />

      <section className="section-padding bg-white">
        <div className="container-max">
          {/* Search */}
          <div className="max-w-xl mx-auto mb-10">
            <div className="relative">
              <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for a question..."
                className="w-full pl-12 pr-4 py-4 rounded-xl border border-slate-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-100 outline-none text-sm transition-all"
              />
            </div>
          </div>

          {/* Category Tabs */}
          {!searchQuery && (
            <div className="flex flex-wrap justify-center gap-2 mb-10">
              {faqCategories.map((cat) => (
                <button
                  key={cat.name}
                  onClick={() => setActiveCategory(cat.name)}
                  className={`px-5 py-2.5 rounded-lg text-sm font-medium transition-all cursor-pointer ${
                    activeCategory === cat.name
                      ? 'bg-primary-600 text-white shadow-md'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          )}

          {/* FAQ List */}
          <div className="max-w-3xl mx-auto">
            {searchQuery && (
              <p className="text-sm text-slate-500 mb-6">
                {filteredFaqs.length} result{filteredFaqs.length !== 1 ? 's' : ''} for &ldquo;{searchQuery}&rdquo;
              </p>
            )}

            {filteredFaqs.length > 0 ? (
              <Accordion items={filteredFaqs} />
            ) : (
              <div className="text-center py-12">
                <p className="text-slate-500 mb-4">No results found for your search.</p>
                <button
                  onClick={() => setSearchQuery('')}
                  className="text-primary-600 font-medium text-sm hover:underline cursor-pointer"
                >
                  Clear search
                </button>
              </div>
            )}
          </div>

          {/* Still Have Questions */}
          <div className="max-w-3xl mx-auto mt-16">
            <div className="bg-primary-50 rounded-2xl p-8 md:p-10 text-center border border-primary-100">
              <h3 className="text-2xl font-bold mb-3">Still Have Questions?</h3>
              <p className="text-slate-600 mb-6">
                Our team is ready to help. Reach out to us and we will get back to you as soon as possible.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <a href="tel:+2348000000000" className="btn-primary text-sm">
                  Call Us
                </a>
                <a href="/contact" className="btn-secondary text-sm">
                  Send a Message
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        headline="Ready to Join Salus Trust?"
        subtext="Explore our healthcare plans and find the right coverage for you, your family, or your organisation."
        ctaText="View Plans"
        ctaLink="/plans/individual"
        secondaryCta="Contact Us"
        secondaryLink="/contact"
        variant="gradient"
      />
    </>
  );
}
