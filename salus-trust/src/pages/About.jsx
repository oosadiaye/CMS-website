import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Heart,
  Shield,
  Eye,
  Target,
  Users,
  BookOpen,
  Handshake,
  CheckCircle,
  Cross,
} from 'lucide-react';
import Breadcrumb from '../components/Breadcrumb';
import PageHero from '../components/PageHero';
import StatsBar from '../components/StatsBar';
import CTASection from '../components/CTASection';
import SEO from '../components/SEO';
import api from '../services/api';

const coreValues = [
  {
    icon: Heart,
    title: 'Compassion',
    description:
      'We treat every individual with empathy and genuine concern, ensuring care that goes beyond clinical treatment to embrace the whole person.',
  },
  {
    icon: Shield,
    title: 'Integrity',
    description:
      'We uphold the highest ethical standards in all our operations, maintaining transparency and honesty in every interaction.',
  },
  {
    icon: Cross,
    title: 'Faith',
    description:
      'Rooted in Catholic social teaching, our faith guides us to serve with purpose, upholding the sanctity of human life and dignity.',
  },
  {
    icon: Users,
    title: 'Inclusivity',
    description:
      'We ensure healthcare access for all Nigerians, regardless of geography, income level, or social status — no one is left behind.',
  },
  {
    icon: BookOpen,
    title: 'Excellence',
    description:
      'We pursue professional excellence in healthcare delivery, partnering with trusted institutions that share our commitment to quality.',
  },
  {
    icon: Handshake,
    title: 'Partnership',
    description:
      'We collaborate with diocesan, private, and accredited healthcare providers to build a stronger, more connected healthcare ecosystem.',
  },
];

const timeline = [
  {
    year: 'Foundation',
    title: 'Established with Purpose',
    description:
      'Salus Trust was founded on the conviction that healthcare is a fundamental right, not a privilege. Born from the Catholic community\'s commitment to serving the whole person.',
  },
  {
    year: 'Growth',
    title: 'Expanding Our Network',
    description:
      'We steadily grew our provider network to include diocesan hospitals, private clinics, and faith-based healthcare facilities across Nigeria\'s major urban centres.',
  },
  {
    year: 'Impact',
    title: 'Reaching Underserved Communities',
    description:
      'Our mission expanded to bridge the healthcare gap in underserved communities, ensuring that geography and income are never barriers to quality care.',
  },
  {
    year: 'Today',
    title: 'A Trusted Healthcare Partner',
    description:
      'Salus Trust stands as a leading faith-based HMO, serving thousands of enrollees with comprehensive healthcare plans that cover prevention to recovery.',
  },
];

const staticBoard = [
  { name: 'Dr. Anthony Idigbe (SAN)', role: 'Chairman', initials: 'AI' },
  { name: 'Chief. Jerry Chukwueke', role: 'Board Member', initials: 'JC' },
  { name: 'Godwin Ukel', role: 'Board Member', initials: 'GU' },
  { name: 'Peter Amangbo', role: 'Board Member', initials: 'PA' },
  { name: 'Tochukwu Chigbo', role: 'MD/CEO', initials: 'TC' },
];

const staticManagement = [
  { name: 'Tochukwu Chigbo', role: 'MD/CEO', initials: 'TC' },
  { name: 'Jubril Felix Balogun', role: 'CFO', initials: 'JB' },
  { name: 'Micheal Madagua', role: 'Head of Human Resources', initials: 'MM' },
  { name: 'Aizehi A. Ukhureigbe', role: 'Head of Risk/Underwriting', initials: 'AU' },
  { name: 'Adenike Adekogbe', role: 'Team Lead, Marketing', initials: 'AA' },
  { name: 'Eniola Agbodun', role: 'Head of Claims', initials: 'EA' },
];

function getInitials(name) {
  return name.split(' ').filter(Boolean).map(w => w[0]).join('').substring(0, 2).toUpperCase();
}

export default function About() {
  const [boardMembers, setBoardMembers] = useState(staticBoard);
  const [managementMembers, setManagementMembers] = useState(staticManagement);

  useEffect(() => {
    api.getTeamMembers()
      .then((data) => {
        if (data && data.length > 0) {
          const board = data
            .filter((m) => m.category === 'board')
            .map((m) => ({ ...m, initials: getInitials(m.name) }));
          const mgmt = data
            .filter((m) => m.category === 'management')
            .map((m) => ({ ...m, initials: getInitials(m.name) }));
          if (board.length > 0) setBoardMembers(board);
          if (mgmt.length > 0) setManagementMembers(mgmt);
        }
      })
      .catch(() => {});
  }, []);

  return (
    <>
      <SEO
        title="About Us - Faith-Based HMO in Nigeria"
        description="Learn about Salus Trust, a Catholic faith-based Health Maintenance Organization delivering accessible, ethical, and compassionate healthcare across Nigeria."
        canonical="/about"
      />
      <PageHero
        title="About Salus Trust"
        subtitle="A Catholic faith-based Health Maintenance Organisation committed to accessible, ethical, and compassionate healthcare for every Nigerian."
        bgImage="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1600&q=80"
      />
      <Breadcrumb items={[{ label: 'About Us' }]} />

      {/* Mission & Vision */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-primary-600 text-sm font-semibold uppercase tracking-wider">
                Who We Are
              </span>
              <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-6">
                Our Purpose and Vision
              </h2>
              <p className="text-slate-600 mb-4 leading-relaxed">
                Salus Trust Limited envisions a Nigeria where quality healthcare is not a privilege reserved
                for a few, but a fundamental right accessible to all. We are committed to building a healthcare
                system that places people at the centre — ensuring that every individual, family, and community
                can access reliable, affordable, and dignified care.
              </p>
              <p className="text-slate-600 mb-4 leading-relaxed">
                Through our extensive network of diocesan, private, and faith-based hospitals and healthcare
                providers, we deliver holistic healthcare services that address not only physical well-being,
                but also emotional and spiritual needs. Our approach to care is rooted in compassion, integrity,
                and service — reflecting the enduring principles of Catholic social teaching.
              </p>
              <p className="text-slate-600 leading-relaxed">
                At Salus Trust, we uphold the sanctity of human life and the dignity of every person. We partner
                with trusted healthcare institutions that share our values, ensuring ethical medical practices,
                professional excellence, and patient-centred service delivery.
              </p>
            </div>

            <div className="space-y-6">
              <div className="bg-primary-50 rounded-2xl p-8 border border-primary-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-primary-600 rounded-xl flex items-center justify-center">
                    <Eye size={24} className="text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-primary-800">Our Vision</h3>
                </div>
                <p className="text-slate-600 leading-relaxed">
                  A Nigeria where quality healthcare is not a privilege reserved for a few, but a fundamental
                  right accessible to all — delivered with compassion, dignity, and professional excellence.
                </p>
              </div>

              <div className="bg-secondary-50 rounded-2xl p-8 border border-secondary-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-secondary-500 rounded-xl flex items-center justify-center">
                    <Target size={24} className="text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-secondary-800">Our Mission</h3>
                </div>
                <p className="text-slate-600 leading-relaxed">
                  To provide accessible, ethical, and compassionate healthcare to every Nigerian through a
                  trusted network of diocesan, private, and accredited providers — ensuring no one is left behind.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="section-padding bg-slate-50">
        <div className="container-max">
          <div className="text-center mb-14">
            <span className="text-primary-600 text-sm font-semibold uppercase tracking-wider">
              What We Do
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4">
              Comprehensive Care at Every Stage
            </h2>
            <p className="text-slate-600 max-w-3xl mx-auto">
              From preventive care to post-recovery support, Salus Trust delivers comprehensive, quality
              healthcare services designed to support individuals at every stage of life.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-md border border-slate-100">
              <h3 className="text-xl font-bold mb-4 text-primary-800">HMO Plans</h3>
              <p className="text-slate-600 leading-relaxed mb-4">
                Comprehensive health insurance packages designed for individuals, families, students, and
                corporate clients — covering everything from routine consultations to specialist treatment.
              </p>
              <ul className="space-y-2">
                {['Individual & family plans', 'Student health plans', 'Corporate plans', 'Flexible pricing tiers'].map(
                  (item, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-slate-600">
                      <CheckCircle size={16} className="text-accent-500 shrink-0" />
                      {item}
                    </li>
                  )
                )}
              </ul>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-md border border-slate-100">
              <h3 className="text-xl font-bold mb-4 text-primary-800">Health Checkup</h3>
              <p className="text-slate-600 leading-relaxed mb-4">
                Routine and specialized health screenings for early diagnosis, helping individuals stay
                ahead of illness through proactive healthcare interventions.
              </p>
              <ul className="space-y-2">
                {[
                  'Routine health screenings',
                  'Specialized diagnostic tests',
                  'Early detection programmes',
                  'Annual medical examinations',
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-slate-600">
                    <CheckCircle size={16} className="text-accent-500 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-md border border-slate-100">
              <h3 className="text-xl font-bold mb-4 text-primary-800">Pharmacy Services</h3>
              <p className="text-slate-600 leading-relaxed mb-4">
                Access to our network of partner pharmacies with prescription support, ensuring enrollees
                receive quality medications as part of their healthcare coverage.
              </p>
              <ul className="space-y-2">
                {['Prescription medications', 'Partner pharmacy network', 'In-patient drug coverage', 'Chronic illness management'].map(
                  (item, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-slate-600">
                      <CheckCircle size={16} className="text-accent-500 shrink-0" />
                      {item}
                    </li>
                  )
                )}
              </ul>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-md border border-slate-100">
              <h3 className="text-xl font-bold mb-4 text-primary-800">Wellness Programs</h3>
              <p className="text-slate-600 leading-relaxed mb-4">
                Wellbeing-focused programs designed to promote holistic health — including fitness,
                nutrition, counselling, and preventive care initiatives for our enrollees.
              </p>
              <ul className="space-y-2">
                {['Fitness & nutrition guidance', 'Counselling services', 'Preventive care initiatives', 'Health education campaigns'].map(
                  (item, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-slate-600">
                      <CheckCircle size={16} className="text-accent-500 shrink-0" />
                      {item}
                    </li>
                  )
                )}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <StatsBar />

      {/* Core Values */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="text-center mb-14">
            <span className="text-primary-600 text-sm font-semibold uppercase tracking-wider">
              Our Foundation
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4">Core Values</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Our services are guided by integrity, professionalism, and a deep sense of responsibility
              to the communities we serve.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {coreValues.map(({ icon: Icon, title, description }, index) => (
              <div
                key={index}
                className="group p-6 rounded-2xl border border-slate-100 bg-white hover:shadow-lg hover:border-primary-200 transition-all duration-300 text-center"
              >
                <div className="w-16 h-16 rounded-2xl bg-primary-50 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary-100 transition-colors">
                  <Icon size={32} className="text-primary-600" />
                </div>
                <h3 className="text-lg font-bold mb-2">{title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Journey / Timeline */}
      <section className="section-padding bg-primary-50">
        <div className="container-max">
          <div className="text-center mb-14">
            <span className="text-primary-600 text-sm font-semibold uppercase tracking-wider">
              Our Journey
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4">Building a Healthier Nigeria</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              From our founding to today, Salus Trust has been driven by a singular mission — making
              quality healthcare accessible to every Nigerian.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {timeline.map(({ year, title, description }, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-md relative">
                <div className="w-12 h-12 bg-primary-600 rounded-xl flex items-center justify-center mb-4">
                  <span className="text-white font-bold text-sm">{String(index + 1).padStart(2, '0')}</span>
                </div>
                <span className="text-primary-600 text-xs font-bold uppercase tracking-wider">{year}</span>
                <h3 className="text-lg font-bold mt-1 mb-2">{title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Board of Directors */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="text-center mb-14">
            <span className="text-primary-600 text-sm font-semibold uppercase tracking-wider">
              Leadership
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4">Board of Directors</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Captains of industry guiding our mission to make healthcare accessible to every Nigerian.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {boardMembers.map((member, index) => (
              <div
                key={member.id || index}
                className="bg-white rounded-2xl border border-slate-100 shadow-md hover:shadow-lg transition-all p-5 text-center group"
              >
                <div className="w-28 h-28 mx-auto mb-4 rounded-xl bg-gradient-to-br from-primary-100 to-primary-50 flex items-center justify-center overflow-hidden border-2 border-primary-200 group-hover:border-primary-400 transition-colors">
                  {member.image_url ? (
                    <img src={member.image_url} alt={member.name} className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-2xl font-bold text-primary-600">{member.initials}</span>
                  )}
                </div>
                <h4 className="font-bold text-sm text-slate-800 leading-tight mb-1">{member.name}</h4>
                <p className="text-xs text-slate-500">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Management Team */}
      <section className="section-padding bg-slate-50">
        <div className="container-max">
          <div className="text-center mb-14">
            <span className="text-primary-600 text-sm font-semibold uppercase tracking-wider">
              Our People
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4">Meet Our Team</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Dedicated professionals committed to delivering quality healthcare services with compassion.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {managementMembers.map((member, index) => (
              <div
                key={member.id || index}
                className="bg-white rounded-2xl border border-slate-100 shadow-md hover:shadow-lg transition-all p-5 text-center group"
              >
                <div className="w-24 h-24 mx-auto mb-4 rounded-xl bg-gradient-to-br from-primary-100 to-primary-50 flex items-center justify-center overflow-hidden border-2 border-primary-200 group-hover:border-primary-400 transition-colors">
                  {member.image_url ? (
                    <img src={member.image_url} alt={member.name} className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-xl font-bold text-primary-600">{member.initials}</span>
                  )}
                </div>
                <h4 className="font-bold text-sm text-slate-800 leading-tight mb-1">{member.name}</h4>
                <p className="text-xs text-slate-500 leading-snug">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Commitment */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="bg-gradient-to-r from-primary-600 to-primary-800 rounded-3xl p-8 md:p-14 text-white">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-6 font-[var(--font-heading)]">
                Our Commitment to You
              </h2>
              <p className="text-primary-100 text-lg leading-relaxed mb-4">
                We promote preventive care, early intervention, and health education as essential pillars of
                long-term wellness. We are dedicated to ethical medical practices that respect moral values
                and human dignity. Our approach to healthcare is holistic — addressing physical, emotional,
                and social well-being.
              </p>
              <p className="text-primary-100 text-lg leading-relaxed mb-8">
                We strive to make healthcare affordable, reliable, and responsive to the needs of individuals
                and families. Above all, we remain steadfast in our commitment to compassionate service,
                ensuring that no one is left behind.
              </p>
              <Link to="/contact" className="btn-accent text-base">
                Get in Touch
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection
        headline="Experience Healthcare with Dignity"
        subtext="Join the Salus Trust family and access quality healthcare guided by faith and compassion."
        ctaText="View Our Plans"
        ctaLink="/plans/individual"
        secondaryCta="Contact Us"
        secondaryLink="/contact"
      />
    </>
  );
}
