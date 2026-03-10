import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle,
  GraduationCap,
  Building,
  HeartHandshake,
  ShieldCheck,
  Download,
  Check,
  X,
} from 'lucide-react';
import Breadcrumb from '../components/Breadcrumb';
import PageHero from '../components/PageHero';
import CTASection from '../components/CTASection';
import SEO from '../components/SEO';

const planNames = ['Green Plus Medium Plan', 'Green Plus Premium Plan'];
const planKeys = ['medium', 'premium'];

const comparisonData = [
  {
    category: 'General Benefits',
    rows: [
      { benefit: 'General Consultation', medium: true, premium: true },
      { benefit: 'Specialist Consultation', medium: '₦3,000 Per Case', premium: '₦5,000 Per Case' },
      { benefit: 'Routine Laboratory Tests', medium: '₦5,000 Per Case', premium: '₦10,000 Per Case' },
      { benefit: 'General Practitioner and Specialist Review', medium: true, premium: true },
      { benefit: 'Hospital Admission', medium: 'General Ward — ₦2,000/Day for 21 Days', premium: 'General Ward — ₦3,000/Day for 21 Days' },
      { benefit: 'Feeding', medium: '₦1,500 Per Day', premium: '₦1,500 Per Day' },
      { benefit: 'Nursing Care', medium: '₦500 Per Day', premium: '₦500 Per Day' },
      { benefit: 'Lab Tests & Prescribed Medicines (In-Patient)', medium: '₦5,000 Per Day', premium: '₦5,000 Per Day' },
    ],
  },
  {
    category: 'Dental Care',
    rows: [
      { benefit: 'Dental Care Limit', medium: '₦5,000 Per Case', premium: '₦10,000 Per Case' },
      { benefit: 'Routine Examination (Dental)', medium: true, premium: true },
      { benefit: 'Pain Relief/Therapy', medium: true, premium: true },
      { benefit: 'Amalgam and Composite Fillings', medium: true, premium: true },
      { benefit: 'Simple Tooth Extraction', medium: true, premium: true },
      { benefit: 'Dental Preventive Care', medium: true, premium: true },
    ],
  },
  {
    category: 'Eye Care',
    rows: [
      { benefit: 'Eye Care Limit', medium: '₦5,000 Per Case', premium: '₦10,000 Per Case' },
      { benefit: 'Optical Consultation and Routine Examination', medium: true, premium: true },
      { benefit: 'Treatment of Primary Eye Infections', medium: true, premium: true },
      { benefit: 'Refraction', medium: true, premium: true },
    ],
  },
  {
    category: 'Surgery & Procedures',
    rows: [
      { benefit: 'Surgery & Procedures Limit', medium: '₦50,000 Per Case', premium: '₦50,000 Per Case' },
      { benefit: 'Simple Sutures', medium: true, premium: true },
      { benefit: 'Drainage of Abscesses', medium: true, premium: true },
      { benefit: 'Drainage of Galactocele', medium: true, premium: true },
      { benefit: 'Drainage for Osteomyelitis', medium: true, premium: true },
      { benefit: 'Drainage for Arthritis & ICD Insertion', medium: true, premium: true },
      { benefit: 'Aspiration of Joints', medium: true, premium: true },
      { benefit: 'Wound Debridement & Repair', medium: true, premium: true },
    ],
  },
  {
    category: 'Screening & Emergency',
    rows: [
      { benefit: 'HIV/AIDS Screening & Counselling', medium: true, premium: true },
      { benefit: 'Routine Medical Screening', medium: false, premium: 'Once Per Year' },
      { benefit: 'Accident & Emergency Limit', medium: '₦50,000 Per Case', premium: '₦50,000 Per Case' },
      { benefit: 'Emergency Stabilization', medium: true, premium: true },
      { benefit: 'Emergency Drugs/Investigation', medium: true, premium: true },
    ],
  },
  {
    category: 'Diagnostics',
    rows: [
      { benefit: 'X-Rays', medium: '₦5,000 Per Case', premium: '₦5,000 Per Case' },
      { benefit: 'Hematology Tests', medium: true, premium: true },
      { benefit: 'Serology Tests', medium: true, premium: true },
      { benefit: 'Urine Chemistry', medium: true, premium: true },
      { benefit: 'Microbiology Tests', medium: true, premium: true },
    ],
  },
  {
    category: 'Wellness & Additional',
    rows: [
      { benefit: 'Wellness: Counselling', medium: true, premium: true },
      { benefit: 'School Clinic Management (incl. Meds, Nurse)', medium: true, premium: true },
    ],
  },
  {
    category: 'Pricing',
    rows: [
      { benefit: 'Premium Per Student Per Annum', medium: '₦15,000', premium: '₦18,000', highlight: true },
    ],
  },
];

const idealFor = [
  {
    icon: GraduationCap,
    title: 'Primary & Secondary Schools',
    description: 'Comprehensive healthcare coverage for students from primary through secondary education.',
  },
  {
    icon: Building,
    title: 'Tertiary Institutions',
    description: 'Affordable health plans designed for universities, polytechnics, and colleges of education.',
  },
  {
    icon: HeartHandshake,
    title: 'Faith-Based Schools',
    description: 'Catholic schools, seminaries, and faith-based educational institutions seeking ethical healthcare.',
  },
  {
    icon: ShieldCheck,
    title: 'Boarding Schools',
    description: 'Complete on-campus healthcare support including school clinic management, nursing, and medications.',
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
  'bg-primary-600 text-white',
  'bg-accent-600 text-white',
];
const pillInactive = [
  'border-primary-600 text-primary-600',
  'border-accent-600 text-accent-600',
];
const headerColors = [
  'text-primary-700',
  'text-accent-600',
];

export default function StudentPlan() {
  const [activeTab, setActiveTab] = useState(null);

  return (
    <>
      <SEO
        title="Student Health Insurance Plan Nigeria"
        description="Affordable student health insurance plans for Nigerian universities and institutions. Comprehensive healthcare coverage designed for students with access to nationwide provider network."
        canonical="/plans/student"
      />
      <PageHero
        title="Student Health Plan"
        subtitle="Affordable, comprehensive healthcare coverage designed for students in educational institutions across Nigeria."
        bgImage="https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=1600&q=80"
      />
      <Breadcrumb items={[{ label: 'Plans', path: '/plans/individual' }, { label: 'Student Health Plan' }]} />

      {/* Plan Comparison Table */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Compare Our Student Plans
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
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full border-collapse max-w-4xl mx-auto">
              <thead>
                <tr className="bg-slate-50">
                  <th className="text-left p-4 text-sm font-semibold text-slate-600 w-[40%] rounded-tl-xl">
                    Benefit
                  </th>
                  {planNames.map((name, i) => (
                    <th
                      key={i}
                      className={`text-center p-4 text-sm font-bold w-[30%] ${headerColors[i]} ${i === 1 ? 'rounded-tr-xl' : ''}`}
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
                        colSpan={3}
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

          {/* Mobile Cards — show one plan at a time */}
          <div className="md:hidden">
            <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
              {planNames.map((name, i) => (
                <button
                  key={i}
                  onClick={() => setActiveTab(i)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer border-2 ${
                    (activeTab ?? 0) === i ? pillColors[i] + ' border-transparent' : 'bg-white ' + pillInactive[i]
                  }`}
                >
                  {name}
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
          <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            {[
              {
                name: 'Green Plus Medium Plan',
                price: '₦15,000',
                color: 'border-primary-600',
                badge: 'bg-primary-600',
                highlights: [
                  'General & specialist consultations',
                  'General ward (21 days)',
                  'Dental & eye care included',
                  'Surgery up to ₦50,000/case',
                  'Emergency stabilization',
                  'School clinic management',
                ],
              },
              {
                name: 'Green Plus Premium Plan',
                price: '₦18,000',
                color: 'border-accent-600',
                badge: 'bg-accent-600',
                featured: true,
                highlights: [
                  'Everything in Medium, plus:',
                  'Higher specialist consultation limit',
                  'Annual medical screening',
                  'Enhanced dental & eye care limits',
                  'Full diagnostics coverage',
                  'School clinic management',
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
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-accent-600 text-white px-4 py-1 rounded-full text-xs font-bold whitespace-nowrap">
                    Recommended
                  </div>
                )}
                <div className={`inline-block px-3 py-1 rounded-full text-white text-xs font-bold mb-4 ${plan.badge}`}>
                  {plan.name}
                </div>
                <div className="mb-1">
                  <span className="text-3xl font-extrabold text-slate-800">{plan.price}</span>
                  <span className="text-sm text-slate-500"> /student/year</span>
                </div>
                <p className="text-xs text-slate-500 mb-6">
                  Per student per annum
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

      {/* Ideal For */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="text-center mb-14">
            <span className="text-primary-600 text-sm font-semibold uppercase tracking-wider">
              Who It's For
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4">
              Ideal for Every Educational Institution
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Our student health plans are designed to serve educational institutions across Nigeria, ensuring
              that students have access to quality healthcare throughout the academic year.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {idealFor.map(({ icon: Icon, title, description }, index) => (
              <div
                key={index}
                className="text-center p-6 rounded-2xl bg-primary-50 hover:bg-primary-100 transition-all group"
              >
                <div className="w-14 h-14 rounded-xl bg-primary-600 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Icon size={28} className="text-white" />
                </div>
                <h3 className="text-lg font-bold mb-2">{title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <section className="section-padding bg-slate-50">
        <div className="container-max">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-primary-600 text-sm font-semibold uppercase tracking-wider">
                Student Advantages
              </span>
              <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-6">
                Why Choose a Student Health Plan?
              </h2>
              <p className="text-slate-600 mb-6 leading-relaxed">
                Our student plans provide schools with a complete healthcare solution — from on-campus clinic management
                to emergency care and specialist consultations — all at an affordable per-student rate.
              </p>

              <div className="space-y-4">
                {[
                  'Affordable rates starting from ₦15,000/student/year',
                  'School clinic management including meds and nurse',
                  'Comprehensive dental and eye care coverage',
                  'Emergency stabilization and accident care',
                  'HIV/AIDS screening and wellness counselling',
                  'Simplified school-wide enrolment and billing',
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle size={18} className="text-accent-500 shrink-0" />
                    <span className="text-sm text-slate-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=600&q=80"
                alt="Students in school environment"
                className="w-full h-[400px] object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      <CTASection
        headline="Healthcare for Your Students"
        subtext="Enrol your school today and give every student access to quality, faith-based healthcare. Contact us to discuss your institution's needs."
        ctaText="Contact Us to Enrol"
        ctaLink="/contact"
        secondaryCta="View Corporate Plans"
        secondaryLink="/plans/corporate"
        variant="gradient"
      />
    </>
  );
}
