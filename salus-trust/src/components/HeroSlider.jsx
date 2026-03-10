import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

const slides = [
  {
    headline: 'Healthcare as a Right, Not a Privilege',
    subtext: 'Quality healthcare accessible to every Nigerian, through faith-based hospitals nationwide.',
    cta: 'Explore Our Plans',
    ctaLink: '/plans/individual',
    bgImage: 'https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?w=1600&q=80',
  },
  {
    headline: 'Compassionate Care, Guided by Faith',
    subtext: 'Holistic healthcare rooted in dignity, compassion, and professional excellence.',
    cta: 'Learn About Us',
    ctaLink: '/about',
    bgImage: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1600&q=80',
  },
  {
    headline: 'From Prevention to Complete Recovery',
    subtext: 'Comprehensive care covering screenings, treatment, maternity, and post-recovery support.',
    cta: 'View Corporate Plans',
    ctaLink: '/plans/corporate',
    bgImage: 'https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=1600&q=80',
  },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const goTo = useCallback(
    (index) => {
      if (isTransitioning) return;
      setIsTransitioning(true);
      setCurrent(index);
      setTimeout(() => setIsTransitioning(false), 700);
    },
    [isTransitioning]
  );

  const next = useCallback(() => goTo((current + 1) % slides.length), [current, goTo]);
  const prev = useCallback(() => goTo((current - 1 + slides.length) % slides.length), [current, goTo]);

  useEffect(() => {
    const interval = setInterval(next, 6000);
    return () => clearInterval(interval);
  }, [next]);

  return (
    <section className="relative h-[600px] md:h-[700px] lg:h-[85vh] overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-all duration-700 ease-in-out ${
            index === current ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
          }`}
        >
          {/* Background image */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${slide.bgImage})` }}
          />
          {/* Reduced opacity overlay — lets images show through */}
          <div className="absolute inset-0 bg-gradient-to-r from-primary-900/70 via-primary-800/55 to-primary-700/40" />

          {/* Content */}
          <div className="relative h-full max-w-7xl mx-auto px-4 md:px-8 flex items-center">
            <div className="max-w-2xl">
              <h1
                className={`text-3xl md:text-5xl lg:text-6xl font-extrabold text-white mb-5 leading-tight font-[var(--font-heading)] transition-all duration-700 drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)] ${
                  index === current ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                }`}
                style={{ transitionDelay: '200ms' }}
              >
                {slide.headline}
              </h1>
              <p
                className={`text-base md:text-lg text-white/90 mb-8 leading-relaxed max-w-lg transition-all duration-700 drop-shadow-[0_1px_3px_rgba(0,0,0,0.4)] ${
                  index === current ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                }`}
                style={{ transitionDelay: '400ms' }}
              >
                {slide.subtext}
              </p>
              <div
                className={`flex flex-wrap gap-4 transition-all duration-700 ${
                  index === current ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                }`}
                style={{ transitionDelay: '600ms' }}
              >
                <Link to={slide.ctaLink} className="btn-accent text-base">
                  {slide.cta}
                  <ArrowRight size={18} />
                </Link>
                <Link
                  to="/contact"
                  className="bg-transparent border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-primary-700 transition-all duration-300 inline-flex items-center gap-2 text-base"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      <button
        onClick={prev}
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/30 transition-all cursor-pointer"
        aria-label="Previous slide"
      >
        <ChevronLeft size={24} />
      </button>
      <button
        onClick={next}
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/30 transition-all cursor-pointer"
        aria-label="Next slide"
      >
        <ChevronRight size={24} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goTo(index)}
            className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
              index === current
                ? 'w-10 bg-secondary-400'
                : 'w-2.5 bg-white/50 hover:bg-white/70'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
