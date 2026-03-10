import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    quote:
      'Salus Trust has completely changed how my family accesses healthcare. Knowing we have reliable coverage through a faith-based organisation gives us peace of mind.',
    name: 'Mrs. Chidinma Okafor',
    role: 'Enrollee, Lagos',
    avatar: 'CO',
  },
  {
    quote:
      'As a small business owner, finding affordable healthcare for my staff was a challenge. Salus Trust\'s corporate plan made it possible to provide quality coverage without breaking the bank.',
    name: 'Mr. Emeka Nwankwo',
    role: 'Business Owner, Abuja',
    avatar: 'EN',
  },
  {
    quote:
      'The care and compassion we experienced at Salus Trust partner hospitals was outstanding. From prenatal to postnatal care, every step was handled with professionalism and warmth.',
    name: 'Dr. Fatima Ibrahim',
    role: 'Enrollee, Kano',
    avatar: 'FI',
  },
  {
    quote:
      'Our company enrolled over 200 employees and the onboarding was seamless. Salus Trust\'s corporate plan offers exceptional value with a network that truly reaches everywhere.',
    name: 'Mr. Adebayo Johnson',
    role: 'HR Director, Port Harcourt',
    avatar: 'AJ',
  },
];

export default function TestimonialCarousel() {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  useEffect(() => {
    const interval = setInterval(next, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="section-padding bg-primary-50">
      <div className="container-max">
        <div className="text-center mb-12">
          <span className="text-primary-600 text-sm font-semibold uppercase tracking-wider">Testimonials</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4">What Our Enrollees Say</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Real stories from individuals and families who trust Salus Trust for their healthcare needs.
          </p>
        </div>

        <div className="relative max-w-3xl mx-auto">
          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 relative overflow-hidden">
            <Quote size={80} className="absolute top-4 right-4 text-primary-100" />

            <div className="relative z-10">
              <p className="text-lg md:text-xl text-slate-700 leading-relaxed mb-8 italic">
                &ldquo;{testimonials[current].quote}&rdquo;
              </p>

              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-primary-600 flex items-center justify-center text-white font-bold text-lg">
                  {testimonials[current].avatar}
                </div>
                <div>
                  <p className="font-semibold text-slate-800">{testimonials[current].name}</p>
                  <p className="text-sm text-slate-500">{testimonials[current].role}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center hover:bg-primary-50 transition-colors cursor-pointer"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={20} className="text-primary-600" />
            </button>

            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrent(index)}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    index === current ? 'w-8 bg-primary-600' : 'w-2 bg-primary-300'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center hover:bg-primary-50 transition-colors cursor-pointer"
              aria-label="Next testimonial"
            >
              <ChevronRight size={20} className="text-primary-600" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
