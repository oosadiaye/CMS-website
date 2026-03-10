import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Shield,
  Heart,
  Users,
  Download,
  Check,
  X,
} from 'lucide-react';
import Breadcrumb from '../components/Breadcrumb';
import PageHero from '../components/PageHero';
import CTASection from '../components/CTASection';
import SEO from '../components/SEO';

const planNames = ['Salus Green Plan', 'Salus White Plan', 'Salus Gold Plan', 'Salus Platinum Plan'];
const planKeys = ['green', 'white', 'gold', 'platinum'];

const comparisonData = [
  {
    category: 'General Benefits',
    rows: [
      { benefit: 'Registration', green: true, white: true, gold: true, platinum: true },
      { benefit: 'General Consultation', green: true, white: true, gold: true, platinum: true },
      { benefit: 'Specialist Consultation', green: true, white: true, gold: true, platinum: true },
      { benefit: 'Laboratory Investigations', green: true, white: true, gold: true, platinum: true },
      { benefit: 'Radiological Investigations', green: 'Limit: ₦5,000/Case', white: 'Limit: ₦10,000/Case', gold: 'Limit: ₦40,000/Case', platinum: 'Limit: ₦100,000/Case' },
      { benefit: 'Prescribed Medicines', green: 'Limit: ₦5,000/Case', white: 'Limit: ₦10,000/Case', gold: 'Limit: ₦20,000/Case', platinum: 'Limit: ₦40,000/Case' },
      { benefit: 'Hospital Admission', green: 'General Ward — 30 Days/Year', white: 'Semi-Private Ward — 30 Days/Year', gold: 'Private Ward — 30 Days/Year', platinum: 'Private Ward — 30 Days/Year' },
    ],
  },
  {
    category: 'Pricing',
    rows: [
      { benefit: 'Premium per Member per Year', green: '₦40,000', white: '₦60,000', gold: '₦150,000', platinum: '₦500,000', highlight: true },
      { benefit: 'Premium per Household (up to 6 persons) per Year', green: '₦200,000', white: '₦300,000', gold: '₦750,000', platinum: '₦2,500,000', highlight: true },
      { benefit: 'Categories of Healthcare Providers', green: 'C, D', white: 'C, D', gold: 'B, C, D', platinum: 'A, B, C, D' },
    ],
  },
  {
    category: 'Dental Care',
    rows: [
      { benefit: 'Examination & Treatment (Dental)', green: '₦5,000/Case', white: '₦10,000/Case', gold: '₦20,000/Case', platinum: '₦40,000/Case' },
      { benefit: 'Simple Extraction & Fillings', green: '₦10,000/Case', white: '₦20,000/Case', gold: '₦40,000/Case', platinum: '₦80,000/Case' },
      { benefit: 'Root Canal & Orthodontics', green: false, white: '₦50,000/Case', gold: '₦100,000/Case', platinum: '₦200,000/Case' },
    ],
  },
  {
    category: 'Eye Care',
    rows: [
      { benefit: 'Eye Exam & Refraction', green: '₦5,000/Case', white: '₦10,000/Case', gold: '₦20,000/Case', platinum: '₦40,000/Case' },
      { benefit: 'Eye Glasses/Frames', green: '₦5,000/2 YRS', white: '₦10,000/2 YRS', gold: '₦20,000/2 YRS', platinum: '₦40,000/2 YRS' },
      { benefit: 'Glaucoma & Cataract', green: false, white: '₦150,000/Case', gold: '₦300,000/Case', platinum: '₦600,000/Case' },
    ],
  },
  {
    category: 'Maternity',
    rows: [
      { benefit: 'Ante Natal & Normal Delivery', green: '₦50,000/Case', white: '₦75,000/Case', gold: '₦100,000/Case', platinum: '₦200,000/Case' },
      { benefit: 'Caesarean Section', green: '₦100,000/Case', white: '₦150,000/Case', gold: '₦300,000/Case', platinum: '₦600,000/Case' },
      { benefit: 'Post Natal Care', green: '1st 4 Weeks', white: '1st 4 Weeks', gold: '1st 4 Weeks', platinum: '1st 4 Weeks' },
    ],
  },
  {
    category: 'Surgery & Specialist Care',
    rows: [
      { benefit: 'Surgery & Procedures', green: '₦100,000/Case', white: '₦150,000/Case', gold: '₦300,000/Case', platinum: '₦600,000/Case' },
      { benefit: 'HIV/AIDS: Screening', green: true, white: true, gold: true, platinum: true },
      { benefit: 'Annual Medical Exam', green: false, white: '₦10,000/YR', gold: '₦30,000/YR', platinum: '₦100,000/YR' },
      { benefit: 'Vaccination', green: false, white: '₦10,000/YR', gold: '₦20,000/YR', platinum: '₦40,000/YR' },
      { benefit: 'Emergency Stabilization', green: '₦100,000/Case', white: '₦150,000/Case', gold: '₦300,000/Case', platinum: '₦600,000/Case' },
      { benefit: 'Local Evacuation', green: '₦10,000/Case', white: '₦15,000/Case', gold: '₦20,000/Case', platinum: '₦40,000/Case' },
    ],
  },
  {
    category: 'Wellness & Additional',
    rows: [
      { benefit: 'Travel Health Insurance', green: false, white: false, gold: '14 Days', platinum: '30 Days' },
      { benefit: 'Physiotherapy', green: false, white: '10 Visits/YR', gold: '16 Visits/YR', platinum: '20 Visits/YR' },
      { benefit: 'Chronic Illness Management', green: false, white: '₦10,000/MTH', gold: '₦20,000/MTH', platinum: '₦40,000/MTH' },
      { benefit: 'Health Equipment', green: false, white: false, gold: false, platinum: 'Glucometer & BP Kit' },
      { benefit: 'Dialysis', green: false, white: false, gold: false, platinum: '12 Sessions' },
      { benefit: 'Cancer Care', green: false, white: false, gold: false, platinum: '12 Sessions' },
      { benefit: 'Mortuary Services', green: false, white: '₦20,000', gold: '₦40,000', platinum: '₦80,000' },
      { benefit: 'Out-of-Pocket Expenses', green: true, white: true, gold: true, platinum: true },
      { benefit: 'Wellness/Fitness', green: true, white: true, gold: true, platinum: true },
    ],
  },
];

const benefits = [
  {
    icon: Shield,
    title: 'Comprehensive Protection',
    description: 'Coverage that spans routine check-ups to specialist treatments, ensuring you are never without care.',
  },
  {
    icon: Heart,
    title: 'Compassionate Service',
    description: 'Healthcare delivered with dignity and respect through our faith-based provider network.',
  },
  {
    icon: Users,
    title: 'Family Extension',
    description: 'Add spouse and dependants to your plan at discounted household rates for complete family coverage.',
  },
];

function CellValue({ value }) {
  if (value === true) {
    return (
      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-accent-50">
        <Check size={14} className="text-accent-600" />
      </span>
    );
  }
  if (value === false) {
    return (
      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-red-50">
        <X size={14} className="text-red-400" />
      </span>
    );
  }
  return <span className="text-sm text-slate-700">{value}</span>;
}

const pillColors = [
  'bg-primary-700 text-white',
  'bg-primary-600 text-white',
  'bg-primary-500 text-white',
  'bg-accent-600 text-white',
];
const pillInactive = [
  'border-primary-700 text-primary-700',
  'border-primary-600 text-primary-600',
  'border-primary-500 text-primary-500',
  'border-accent-600 text-accent-600',
];
const headerColors = [
  'text-primary-700',
  'text-primary-600',
  'text-primary-500',
  'text-accent-600',
];

export default function IndividualPlans() {
  const [activeTab, setActiveTab] = useState(null);

  return (
    <>
      <SEO
        title="Individual & Family Health Insurance Plans"
        description="Affordable individual and family health insurance plans in Nigeria. Choose from Green, White, Gold, and Platinum plans with comprehensive coverage including maternity, dental, and specialist care."
        canonical="/plans/individual"
      />
      <PageHero
        title="Individual & Family Plan"
        subtitle="Affordable, comprehensive healthcare coverage tailored to your personal and family needs — from preventive care to specialist treatment."
        bgImage="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1600&q=80"
      />
      <Breadcrumb items={[{ label: 'Plans', path: '/plans/individual' }, { label: 'Individual & Family Plan' }]} />

      {/* Plan Comparison Table */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Compare Our Individual & Family Plans
            </h2>

            {/* Plan Selector Pills */}
            <div className="flex flex-wrap justify-center gap-3 mb-4">
              {planNames.map((name, i) => (
                <button
                  key={i}
                  onClick={() => setActiveTab(activeTab === i ? null : i)}
                  className={`px-5 py-2 rounded-full text-sm font-semibold transition-all cursor-pointer ${
                    activeTab === i ? pillColors[i] + ' shadow-lg scale-105' : pillColors[i] + ' opacity-80 hover:opacity-100'
                  }`}
                >
                  {name}
                </button>
              ))}
            </div>

            <button className="inline-flex items-center gap-2 text-sm text-slate-500 border border-slate-200 px-4 py-2 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer">
              <Download size={16} />
              Download PDF
            </button>
          </div>

          {/* Desktop Table */}
          <div className="hidden lg:block overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-slate-50">
                  <th className="text-left p-4 text-sm font-semibold text-slate-600 w-[24%] rounded-tl-xl">
                    Benefit
                  </th>
                  {planNames.map((name, i) => (
                    <th
                      key={i}
                      className={`text-center p-4 text-sm font-bold w-[19%] ${headerColors[i]} ${i === 3 ? 'rounded-tr-xl' : ''}`}
                    >
                      {name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparisonData.map((section) => (
                  <>
                    <tr key={section.category}>
                      <td
                        colSpan={5}
                        className="bg-primary-50 px-4 py-3 text-sm font-bold text-primary-800 uppercase tracking-wider border-t-2 border-primary-100"
                      >
                        {section.category}
                      </td>
                    </tr>
                    {section.rows.map((row, rowIdx) => (
                      <tr
                        key={`${section.category}-${rowIdx}`}
                        className={`border-b border-slate-100 ${
                          row.highlight ? 'bg-primary-50/50 font-semibold' : 'hover:bg-slate-50'
                        }`}
                      >
                        <td className="p-4 text-sm text-slate-700">{row.benefit}</td>
                        {planKeys.map((key) => (
                          <td key={key} className="p-4 text-center">
                            <CellValue value={row[key]} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </>
                ))}
              </tbody>
            </table>
          </div>

          {/* Tablet Table (2-plan side by side is too cramped, use mobile view) */}
          {/* Mobile Cards — show one plan at a time */}
          <div className="lg:hidden">
            <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
              {planNames.map((name, i) => (
                <button
                  key={i}
                  onClick={() => setActiveTab(i)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer border-2 ${
                    (activeTab ?? 0) === i ? pillColors[i] + ' border-transparent' : 'bg-white ' + pillInactive[i]
                  }`}
                >
                  {name.replace('Salus ', '')}
                </button>
              ))}
            </div>

            {comparisonData.map((section) => (
              <div key={section.category} className="mb-6">
                <h4 className="bg-primary-50 px-4 py-3 text-sm font-bold text-primary-800 uppercase tracking-wider rounded-t-xl">
                  {section.category}
                </h4>
                <div className="border border-slate-100 rounded-b-xl overflow-hidden">
                  {section.rows.map((row, rowIdx) => {
                    const key = planKeys[activeTab ?? 0];
                    const value = row[key];
                    return (
                      <div
                        key={rowIdx}
                        className={`flex items-center justify-between px-4 py-3 text-sm ${
                          rowIdx < section.rows.length - 1 ? 'border-b border-slate-50' : ''
                        } ${row.highlight ? 'bg-primary-50/50 font-semibold' : ''}`}
                      >
                        <span className="text-slate-700 pr-4 flex-1">{row.benefit}</span>
                        <span className="shrink-0">
                          <CellValue value={value} />
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Plan Summary Cards */}
      <section className="section-padding bg-slate-50">
        <div className="container-max">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                name: 'Salus Green Plan',
                price: '₦40,000',
                household: '₦200,000',
                color: 'border-primary-700',
                badge: 'bg-primary-700',
                highlights: [
                  'General ward (30 days)',
                  'Basic dental & eye care',
                  'Maternity coverage',
                  'Surgery up to ₦100K/case',
                  'Emergency stabilization',
                  'Provider categories: C, D',
                ],
              },
              {
                name: 'Salus White Plan',
                price: '₦60,000',
                household: '₦300,000',
                color: 'border-primary-600',
                badge: 'bg-primary-600',
                highlights: [
                  'Semi-private ward (30 days)',
                  'Enhanced dental & eye care',
                  'Physiotherapy (10 visits/yr)',
                  'Chronic illness management',
                  'Vaccination coverage',
                  'Provider categories: C, D',
                ],
              },
              {
                name: 'Salus Gold Plan',
                price: '₦150,000',
                household: '₦750,000',
                color: 'border-primary-500',
                badge: 'bg-primary-500',
                featured: true,
                highlights: [
                  'Private ward (30 days)',
                  'Glaucoma & cataract coverage',
                  'Travel health insurance (14 days)',
                  'Physiotherapy (16 visits/yr)',
                  'Surgery up to ₦300K/case',
                  'Provider categories: B, C, D',
                ],
              },
              {
                name: 'Salus Platinum Plan',
                price: '₦500,000',
                household: '₦2,500,000',
                color: 'border-accent-600',
                badge: 'bg-accent-600',
                highlights: [
                  'Private ward (30 days)',
                  'Cancer care (12 sessions)',
                  'Dialysis (12 sessions)',
                  'Travel insurance (30 days)',
                  'Glucometer & BP kit',
                  'Provider categories: A, B, C, D',
                ],
              },
            ].map((plan, index) => (
              <div
                key={index}
                className={`bg-white rounded-2xl border-t-4 ${plan.color} shadow-md p-7 ${
                  plan.featured ? 'ring-2 ring-primary-200 relative' : ''
                }`}
              >
                {plan.featured && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary-500 text-white px-4 py-1 rounded-full text-xs font-bold whitespace-nowrap">
                    Popular Choice
                  </div>
                )}
                <div className={`inline-block px-3 py-1 rounded-full text-white text-xs font-bold mb-4 ${plan.badge}`}>
                  {plan.name}
                </div>
                <div className="mb-1">
                  <span className="text-2xl lg:text-3xl font-extrabold text-slate-800">{plan.price}</span>
                  <span className="text-sm text-slate-500"> /member/yr</span>
                </div>
                <p className="text-xs text-slate-500 mb-6">
                  {plan.household} per household (up to 6 persons)
                </p>
                <ul className="space-y-3 mb-8">
                  {plan.highlights.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm">
                      <Check size={16} className="text-accent-500 shrink-0 mt-0.5" />
                      <span className="text-slate-600">{item}</span>
                    </li>
                  ))}
                </ul>
                <Link to="/contact" className="btn-primary w-full justify-center text-sm">
                  Get Started
                  <ArrowRight size={16} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="text-center mb-14">
            <span className="text-primary-600 text-sm font-semibold uppercase tracking-wider">
              Why Individual Plans
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4">
              Benefits of Enrolling
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {benefits.map(({ icon: Icon, title, description }, index) => (
              <div key={index} className="text-center p-6">
                <div className="w-16 h-16 rounded-2xl bg-primary-50 flex items-center justify-center mx-auto mb-4">
                  <Icon size={32} className="text-primary-600" />
                </div>
                <h3 className="text-lg font-bold mb-2">{title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How to Enrol */}
      <section className="section-padding bg-primary-50">
        <div className="container-max">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">How to Enrol</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Getting started with Salus Trust is simple. Follow these steps to secure your healthcare coverage.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              { step: '01', title: 'Choose a Plan', desc: 'Review our Green, White, Gold, or Platinum plans and select the one that fits your needs and budget.' },
              { step: '02', title: 'Get in Touch', desc: 'Contact us via phone, email, or our online form to begin the enrolment process.' },
              { step: '03', title: 'Complete Registration', desc: 'Provide your personal details and complete the registration documentation.' },
              { step: '04', title: 'Start Using Your Plan', desc: 'Receive your Salus Trust ID and begin accessing healthcare at any network provider.' },
            ].map(({ step, title, desc }, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 shadow-md text-center relative">
                <div className="text-4xl font-extrabold text-primary-100 mb-3 font-[var(--font-heading)]">{step}</div>
                <h3 className="text-lg font-bold mb-2">{title}</h3>
                <p className="text-sm text-slate-600">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        headline="Ready to Secure Your Health?"
        subtext="Enrol in a Salus Trust individual plan today and join thousands of Nigerians who enjoy quality, faith-based healthcare."
        ctaText="Contact Us to Enrol"
        ctaLink="/contact"
        secondaryCta="View Student Plan"
        secondaryLink="/plans/student"
      />
    </>
  );
}
