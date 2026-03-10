import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle,
  XCircle,
  Building2,
  BarChart3,
  HeartPulse,
  Shield,
  Headphones,
  FileText,
  Download,
  Check,
  X,
} from 'lucide-react';
import Breadcrumb from '../components/Breadcrumb';
import PageHero from '../components/PageHero';
import CTASection from '../components/CTASection';
import SEO from '../components/SEO';

const planNames = ['Salus Elite Plan', 'Salus Enhanced Plan', 'Salus Flex Plan'];

const comparisonData = [
  {
    category: 'General Benefits',
    rows: [
      { benefit: 'Region of Cover', elite: 'Nigeria, India, UAE, South Africa', enhanced: 'Local', flex: 'Local' },
      { benefit: 'Global Limit (Principal/Dependant)', elite: '₦7,500,000/YR', enhanced: '₦1,000,000/YR', flex: '₦2,000,000/YR' },
      { benefit: 'Out-Patient Care Limit (Principal/Individual)', elite: '₦3,500,000/YR', enhanced: '₦300,000/YR', flex: '₦750,000/YR' },
      { benefit: 'General Consultation', elite: true, enhanced: true, flex: true },
      { benefit: 'Specialist Consultation (All Specialties)', elite: true, enhanced: true, flex: true },
      { benefit: 'Laboratory Tests', elite: true, enhanced: true, flex: true },
      { benefit: 'Radiological Investigations', elite: true, enhanced: 'MRI not included', flex: true },
      { benefit: 'Prescribed Medicines & Consumables', elite: true, enhanced: true, flex: true },
    ],
  },
  {
    category: 'In-Patient Care',
    rows: [
      { benefit: 'In-Patient Care Limit', elite: '₦5,000,000/YR', enhanced: '₦700,000/YR', flex: '₦1,250,000/YR' },
      { benefit: 'Hospital Admission', elite: 'Private Ward — 60 Days/Year', enhanced: 'Semi-Private Ward — 30 Days/Year', flex: 'Private Ward — 30 Days/Year' },
      { benefit: 'Surgeries', elite: '₦2,000,000/YR', enhanced: '₦200,000/YR', flex: '₦400,000/YR' },
      { benefit: 'Intensive Care Unit', elite: 'Up to 14 Days', enhanced: 'Up to 3 Days', flex: 'Up to 5 Days' },
      { benefit: 'Cancer Treatment', elite: 'Up to ₦1,000,000', enhanced: false, flex: 'Up to ₦200,000' },
      { benefit: 'Dialysis', elite: 'Up to 12 Sessions', enhanced: 'Up to 2 Sessions', flex: 'Up to 4 Sessions' },
      { benefit: 'HIV/AIDS: Screening & Counselling', elite: true, enhanced: true, flex: true },
      { benefit: 'Psychiatric Treatment', elite: 'Up to 8 Weeks', enhanced: 'Up to 4 Weeks', flex: 'Up to 6 Weeks' },
      { benefit: 'Physiotherapy', elite: 'Unlimited', enhanced: '12 Sessions', flex: '16 Sessions' },
      { benefit: 'Local Evacuation', elite: 'Up to ₦50,000/Case', enhanced: 'Up to ₦10,000/Case', flex: 'Up to ₦20,000/Case' },
    ],
  },
  {
    category: 'Dental Care',
    rows: [
      { benefit: 'Dental Care Limit/YR', elite: '₦1,000,000', enhanced: '₦100,000', flex: '₦250,000' },
      { benefit: 'Examination, Treatment, Extraction, Composite Filling', elite: true, enhanced: true, flex: true },
      { benefit: 'Root Canal & Orthodontics', elite: 'Up to ₦400,000', enhanced: 'Up to ₦40,000', flex: 'Up to ₦100,000' },
      { benefit: 'Tooth Replacement', elite: 'Up to ₦500,000', enhanced: 'Up to ₦40,000', flex: 'Up to ₦100,000' },
    ],
  },
  {
    category: 'Eye Care',
    rows: [
      { benefit: 'Eye Care Limit/YR', elite: '₦750,000', enhanced: '₦100,000', flex: '₦250,000' },
      { benefit: 'Examination & Treatment', elite: true, enhanced: true, flex: true },
      { benefit: 'Eye Glasses/Frames (Once per 2 years)', elite: '₦200,000/2 YRS', enhanced: '₦25,000/2 YRS', flex: '₦50,000/2 YRS' },
      { benefit: 'Glaucoma & Cataract Procedures', elite: 'Up to ₦500,000', enhanced: 'Up to ₦50,000', flex: 'Up to ₦150,000' },
    ],
  },
  {
    category: 'Maternity & Family',
    rows: [
      { benefit: 'Obstetrics & Gynaecology', elite: 'Up to ₦1,000,000', enhanced: 'Up to ₦150,000', flex: 'Up to ₦250,000' },
      { benefit: 'Ante Natal, Assisted & Normal Delivery', elite: true, enhanced: true, flex: true },
      { benefit: 'Caesarean Section', elite: true, enhanced: true, flex: true },
      { benefit: 'Neo Natal Care (1st 6 weeks)', elite: true, enhanced: true, flex: true },
      { benefit: 'Routine Immunization (NPI)', elite: true, enhanced: true, flex: true },
      { benefit: 'Additional Immunization', elite: true, enhanced: true, flex: true },
      { benefit: 'Family Planning/Infertility', elite: 'Up to ₦200,000', enhanced: 'Up to ₦50,000', flex: 'Up to ₦100,000' },
      { benefit: 'NaProTechnology', elite: 'Up to ₦500,000', enhanced: 'Up to ₦100,000', flex: 'Up to ₦200,000' },
    ],
  },
  {
    category: 'Wellness & Digital',
    rows: [
      { benefit: 'Medical Screening', elite: 'Up to ₦200,000/2 Years', enhanced: 'Up to ₦30,000/2 Years', flex: 'Up to ₦80,000/2 Years' },
      { benefit: 'E-Consultation', elite: true, enhanced: true, flex: true },
      { benefit: 'E-Investigation', elite: true, enhanced: false, flex: true },
      { benefit: 'E-Pharmacy', elite: true, enhanced: true, flex: true },
      { benefit: 'Overseas Travel Insurance', elite: '30 Travel Days', enhanced: '7 Travel Days', flex: '14 Travel Days' },
      { benefit: 'Access to E-Portal', elite: true, enhanced: true, flex: true },
      { benefit: 'Access to 24 Hour Contact Centre', elite: true, enhanced: true, flex: true },
    ],
  },
  {
    category: 'Pricing',
    rows: [
      { benefit: 'Premium per Staff per Year', elite: '₦600,000', enhanced: '₦60,000', flex: '₦120,000', highlight: true },
      { benefit: 'Premium per Household (up to 6 persons)', elite: '₦3,000,000', enhanced: '₦300,000', flex: '₦600,000', highlight: true },
      { benefit: 'Categories of Healthcare Providers', elite: 'A, B, C, D', enhanced: 'C, D', flex: 'B, C, D' },
    ],
  },
];

const corporateFeatures = [
  {
    icon: Building2,
    title: 'Scalable Solutions',
    description: 'Plans that grow with your organisation — from startups to large enterprises with thousands of employees.',
  },
  {
    icon: BarChart3,
    title: 'Utilisation Analytics',
    description: 'Detailed monthly and quarterly reports on plan utilisation, enabling data-driven decisions on employee health.',
  },
  {
    icon: HeartPulse,
    title: 'Wellness Programmes',
    description: 'On-site health talks, wellness workshops, and preventive screening campaigns for your workforce.',
  },
  {
    icon: Shield,
    title: 'Regulatory Compliance',
    description: 'Plans structured to meet NHIS requirements and employee healthcare obligations under Nigerian law.',
  },
  {
    icon: Headphones,
    title: 'Dedicated Support',
    description: 'A named corporate account manager with direct access to our care coordination and claims resolution teams.',
  },
  {
    icon: FileText,
    title: 'Simplified Administration',
    description: 'Digital enrolment portal, streamlined billing, and hassle-free claims processing for your HR team.',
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

export default function CorporatePlans() {
  const [activeTab, setActiveTab] = useState(null); // null = show full table

  return (
    <>
      <SEO
        title="Corporate Health Insurance Plans Nigeria"
        description="Scalable corporate health insurance plans for Nigerian businesses. Elite, Enhanced, and Flex plans with employee wellness programmes, international coverage, and dedicated account management."
        canonical="/plans/corporate"
      />
      <PageHero
        title="Corporate Plans"
        subtitle="Scalable employee healthcare solutions built for organisations that invest in their people — from startups to large enterprises."
        bgImage="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&q=80"
      />
      <Breadcrumb items={[{ label: 'Plans', path: '/plans/individual' }, { label: 'Corporate Plans' }]} />

      {/* Plan Comparison Table */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Compare Our Corporate Health Plans
            </h2>

            {/* Plan Selector Pills */}
            <div className="flex flex-wrap justify-center gap-3 mb-4">
              {planNames.map((name, i) => {
                const colors = [
                  'bg-primary-600 text-white',
                  'bg-primary-500 text-white',
                  'bg-accent-500 text-white',
                ];
                return (
                  <button
                    key={i}
                    onClick={() => setActiveTab(activeTab === i ? null : i)}
                    className={`px-5 py-2 rounded-full text-sm font-semibold transition-all cursor-pointer ${
                      activeTab === i ? colors[i] + ' shadow-lg scale-105' : colors[i] + ' opacity-80 hover:opacity-100'
                    }`}
                  >
                    {name}
                  </button>
                );
              })}
            </div>

            <button className="inline-flex items-center gap-2 text-sm text-slate-500 border border-slate-200 px-4 py-2 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer">
              <Download size={16} />
              Download PDF
            </button>
          </div>

          {/* Desktop Table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-slate-50">
                  <th className="text-left p-4 text-sm font-semibold text-slate-600 w-[30%] rounded-tl-xl">
                    Benefit
                  </th>
                  <th className="text-center p-4 text-sm font-bold text-primary-700 w-[23.3%]">
                    Salus Elite Plan
                  </th>
                  <th className="text-center p-4 text-sm font-bold text-primary-600 w-[23.3%]">
                    Salus Enhanced Plan
                  </th>
                  <th className="text-center p-4 text-sm font-bold text-accent-600 w-[23.3%] rounded-tr-xl">
                    Salus Flex Plan
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparisonData.map((section) => (
                  <>
                    <tr key={section.category}>
                      <td
                        colSpan={4}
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
                        <td className="p-4 text-center">
                          <CellValue value={row.elite} />
                        </td>
                        <td className="p-4 text-center">
                          <CellValue value={row.enhanced} />
                        </td>
                        <td className="p-4 text-center">
                          <CellValue value={row.flex} />
                        </td>
                      </tr>
                    ))}
                  </>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards — show one plan at a time */}
          <div className="md:hidden">
            {/* Mobile tab selector */}
            <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
              {planNames.map((name, i) => {
                const colors = [
                  'bg-primary-600 text-white',
                  'bg-primary-500 text-white',
                  'bg-accent-500 text-white',
                ];
                const inactiveColors = [
                  'border-primary-600 text-primary-600',
                  'border-primary-500 text-primary-500',
                  'border-accent-500 text-accent-500',
                ];
                return (
                  <button
                    key={i}
                    onClick={() => setActiveTab(i)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer border-2 ${
                      (activeTab ?? 0) === i ? colors[i] + ' border-transparent' : 'bg-white ' + inactiveColors[i]
                    }`}
                  >
                    {name.replace('Salus ', '')}
                  </button>
                );
              })}
            </div>

            {comparisonData.map((section) => (
              <div key={section.category} className="mb-6">
                <h4 className="bg-primary-50 px-4 py-3 text-sm font-bold text-primary-800 uppercase tracking-wider rounded-t-xl">
                  {section.category}
                </h4>
                <div className="border border-slate-100 rounded-b-xl overflow-hidden">
                  {section.rows.map((row, rowIdx) => {
                    const value =
                      (activeTab ?? 0) === 0 ? row.elite : (activeTab ?? 0) === 1 ? row.enhanced : row.flex;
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
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Salus Enhanced Plan',
                price: '₦60,000',
                household: '₦300,000',
                color: 'border-primary-500',
                badge: 'bg-primary-500',
                highlights: [
                  'Local coverage',
                  '₦1,000,000 global limit',
                  'Semi-private ward (30 days)',
                  'Dental & eye care included',
                  'Maternity coverage',
                  'Provider categories: C, D',
                ],
              },
              {
                name: 'Salus Flex Plan',
                price: '₦120,000',
                household: '₦600,000',
                color: 'border-accent-500',
                badge: 'bg-accent-500',
                featured: true,
                highlights: [
                  'Local coverage',
                  '₦2,000,000 global limit',
                  'Private ward (30 days)',
                  'Comprehensive dental & eye care',
                  'Full maternity package',
                  'Provider categories: B, C, D',
                ],
              },
              {
                name: 'Salus Elite Plan',
                price: '₦600,000',
                household: '₦3,000,000',
                color: 'border-primary-700',
                badge: 'bg-primary-700',
                highlights: [
                  'Nigeria, India, UAE, South Africa',
                  '₦7,500,000 global limit',
                  'Private ward (60 days)',
                  'Unlimited physiotherapy',
                  'Cancer treatment up to ₦1M',
                  'Provider categories: A, B, C, D',
                ],
              },
            ].map((plan, index) => (
              <div
                key={index}
                className={`bg-white rounded-2xl border-t-4 ${plan.color} shadow-md p-8 ${
                  plan.featured ? 'ring-2 ring-accent-200 relative' : ''
                }`}
              >
                {plan.featured && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-accent-500 text-white px-4 py-1 rounded-full text-xs font-bold">
                    Popular Choice
                  </div>
                )}
                <div className={`inline-block px-3 py-1 rounded-full text-white text-xs font-bold mb-4 ${plan.badge}`}>
                  {plan.name}
                </div>
                <div className="mb-1">
                  <span className="text-3xl font-extrabold text-slate-800">{plan.price}</span>
                  <span className="text-sm text-slate-500"> /staff/year</span>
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

      {/* Corporate Features */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="text-center mb-14">
            <span className="text-primary-600 text-sm font-semibold uppercase tracking-wider">
              Corporate Advantages
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4">
              Built for Business
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Beyond healthcare coverage, our corporate plans include tools and services designed
              to make employee health management seamless for your organisation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {corporateFeatures.map(({ icon: Icon, title, description }, index) => (
              <div
                key={index}
                className="group p-6 rounded-2xl border border-slate-100 bg-white hover:shadow-lg hover:border-primary-200 transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-xl bg-primary-50 flex items-center justify-center mb-4 group-hover:bg-primary-100 transition-colors">
                  <Icon size={28} className="text-primary-600" />
                </div>
                <h3 className="text-lg font-bold mb-2">{title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Corporate Process */}
      <section className="section-padding bg-primary-50">
        <div className="container-max">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Corporate Onboarding Process</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Getting your organisation enrolled is straightforward. Our team handles everything from
              plan design to employee onboarding.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                step: '01',
                title: 'Initial Consultation',
                desc: 'Meet with our corporate team to discuss your organisation\'s size, budget, and healthcare priorities.',
              },
              {
                step: '02',
                title: 'Plan Design',
                desc: 'We design a tailored plan that meets your employees\' healthcare needs within your budget framework.',
              },
              {
                step: '03',
                title: 'Agreement & Enrolment',
                desc: 'Finalise terms, sign the service agreement, and onboard employees through our digital portal.',
              },
              {
                step: '04',
                title: 'Ongoing Support',
                desc: 'Your dedicated account manager provides continuous support, reporting, and plan optimisation.',
              },
            ].map(({ step, title, desc }, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 shadow-md text-center">
                <div className="text-4xl font-extrabold text-primary-100 mb-3 font-[var(--font-heading)]">{step}</div>
                <h3 className="text-lg font-bold mb-2">{title}</h3>
                <p className="text-sm text-slate-600">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trusted By */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="bg-gradient-to-r from-primary-600 to-primary-800 rounded-3xl p-8 md:p-14">
            <div className="grid md:grid-cols-2 gap-10 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 font-[var(--font-heading)]">
                  Trusted by Organisations Across Nigeria
                </h2>
                <p className="text-primary-100 text-lg leading-relaxed mb-6">
                  From faith-based institutions to corporate enterprises, organisations across Nigeria
                  trust Salus Trust to deliver reliable, ethical, and comprehensive healthcare for their
                  teams.
                </p>
                <div className="space-y-3">
                  {[
                    'Seamless digital onboarding for employees',
                    'Real-time claims tracking and resolution',
                    'Dedicated 24/7 corporate support line',
                    'Customisable benefits to suit any workforce',
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <CheckCircle size={18} className="text-secondary-400 shrink-0" />
                      <span className="text-white/90 text-sm">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="text-center">
                <div className="inline-grid grid-cols-2 gap-6">
                  {[
                    { value: '200+', label: 'Corporate Clients' },
                    { value: '50K+', label: 'Employees Covered' },
                    { value: '98%', label: 'Retention Rate' },
                    { value: '24/7', label: 'Support Access' },
                  ].map(({ value, label }, i) => (
                    <div key={i} className="bg-white/10 rounded-xl p-5">
                      <p className="text-3xl font-extrabold text-white font-[var(--font-heading)]">{value}</p>
                      <p className="text-primary-200 text-xs mt-1">{label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        headline="Partner with Salus Trust for Your Workforce"
        subtext="Request a corporate proposal today and discover how we can support your employees' healthcare needs."
        ctaText="Request a Proposal"
        ctaLink="/contact"
        secondaryCta="Call Our Corporate Team"
        secondaryLink="/contact"
        variant="dark"
      />
    </>
  );
}
