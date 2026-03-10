import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, Loader2 } from 'lucide-react';
import Breadcrumb from '../components/Breadcrumb';
import PageHero from '../components/PageHero';
import Toast from '../components/Toast';
import SEO from '../components/SEO';
import api from '../services/api';

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [toast, setToast] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.submitContactForm(form);
      setToast({ message: 'Thank you! Your message has been sent. We will get back to you shortly.', type: 'success' });
      setForm({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch {
      setToast({ message: 'Failed to send message. Please try again or contact us directly.', type: 'error' });
    } finally {
      setSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: Phone,
      title: 'Phone',
      details: ['+234 811 389 8231', '+234 805 227 2587'],
      color: 'bg-primary-50 text-primary-600',
    },
    {
      icon: Mail,
      title: 'Email',
      details: ['info@salustrustng.com'],
      color: 'bg-secondary-50 text-secondary-600',
    },
    {
      icon: MapPin,
      title: 'Address',
      details: ['NO 6/7 Force Road, Opposite TBS,', 'Lagos Island, Lagos'],
      color: 'bg-accent-50 text-accent-600',
    },
    {
      icon: Clock,
      title: 'Working Hours',
      details: ['Monday - Friday: 8:00 AM - 6:00 PM', 'Saturday: 9:00 AM - 2:00 PM'],
      color: 'bg-primary-50 text-primary-600',
    },
  ];

  return (
    <>
      <SEO
        title="Contact Us"
        description="Contact Salus Trust HMO for enquiries about health insurance plans, enrolment, claims, or partnership opportunities. Call +234 805 227 2587 or visit us at Lagos Island."
        canonical="/contact"
      />
      <PageHero
        title="Contact Us"
        subtitle="We are here to help. Reach out to our team for enquiries about plans, enrolment, claims, or partnership opportunities."
        bgImage="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?w=1600&q=80"
      />
      <Breadcrumb items={[{ label: 'Contact' }]} />

      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Info */}
            <div>
              <span className="text-primary-600 text-sm font-semibold uppercase tracking-wider">
                Get in Touch
              </span>
              <h2 className="text-2xl md:text-3xl font-bold mt-2 mb-6">
                We'd Love to Hear From You
              </h2>
              <p className="text-slate-600 mb-8 leading-relaxed">
                Whether you are looking to enrol, have questions about your plan, or want to explore
                partnership opportunities, our team is ready to assist you.
              </p>

              <div className="space-y-6">
                {contactInfo.map(({ icon: Icon, title, details, color }, index) => (
                  <div key={index} className="flex gap-4">
                    <div className={`w-12 h-12 rounded-xl ${color} flex items-center justify-center shrink-0`}>
                      <Icon size={22} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm text-slate-800 mb-1">{title}</h4>
                      {details.map((detail, i) => (
                        <p key={i} className="text-sm text-slate-600">{detail}</p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-slate-50 rounded-2xl p-8 md:p-10 border border-slate-100">
                <h3 className="text-xl font-bold mb-6">Send Us a Message</h3>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid md:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-100 outline-none text-sm transition-all bg-white"
                        placeholder="Enter your full name"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-100 outline-none text-sm transition-all bg-white"
                        placeholder="Enter your email address"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-1.5">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-100 outline-none text-sm transition-all bg-white"
                        placeholder="+234 800 000 0000"
                      />
                    </div>
                    <div>
                      <label htmlFor="subject" className="block text-sm font-medium text-slate-700 mb-1.5">
                        Subject *
                      </label>
                      <select
                        id="subject"
                        name="subject"
                        value={form.subject}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-100 outline-none text-sm transition-all bg-white"
                      >
                        <option value="">Select a subject</option>
                        <option value="enrolment">Plan Enrolment</option>
                        <option value="individual">Individual Plan Enquiry</option>
                        <option value="student">Student Health Plan Enquiry</option>
                        <option value="corporate">Corporate Plan Enquiry</option>
                        <option value="claims">Claims Support</option>
                        <option value="provider">Provider Network</option>
                        <option value="partnership">Partnership Opportunities</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-1.5">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      required
                      rows="5"
                      className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-100 outline-none text-sm transition-all bg-white resize-none"
                      placeholder="How can we help you?"
                    />
                  </div>

                  <button type="submit" disabled={submitting} className="btn-primary text-sm disabled:opacity-60">
                    {submitting ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
                    {submitting ? 'Sending...' : 'Send Message'}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Google Map */}
      <section className="bg-slate-100">
        <iframe
          title="Salus Trust Office Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3964.7286!2d3.4069!3d6.4474!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103b8b2a2b4c5c5d%3A0x5a5b5c5d5e5f5g5h!2s6%2F7+Force+Road%2C+Lagos+Island%2C+Lagos!5e0!3m2!1sen!2sng!4v1709500000000!5m2!1sen!2sng"
          width="100%"
          height="400"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="w-full"
        />
      </section>

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </>
  );
}
