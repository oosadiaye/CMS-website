import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function CTASection({
  headline = 'Ready to Get Started?',
  subtext = 'Join thousands of Nigerians who trust Salus Trust for their healthcare needs.',
  ctaText = 'Get a Plan Today',
  ctaLink = '/plans/individual',
  secondaryCta,
  secondaryLink,
  variant = 'primary',
}) {
  const variants = {
    primary: 'bg-primary-600',
    dark: 'bg-primary-900',
    gradient: 'bg-gradient-to-r from-primary-700 to-primary-500',
  };

  return (
    <section className={`${variants[variant]} py-16 md:py-20`}>
      <div className="max-w-7xl mx-auto px-4 md:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 font-[var(--font-heading)]">
          {headline}
        </h2>
        <p className="text-primary-100 text-lg max-w-2xl mx-auto mb-8">{subtext}</p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link to={ctaLink} className="btn-accent text-base">
            {ctaText}
            <ArrowRight size={18} />
          </Link>
          {secondaryCta && (
            <Link
              to={secondaryLink || '/contact'}
              className="bg-transparent border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-primary-700 transition-all duration-300 inline-flex items-center gap-2 text-base"
            >
              {secondaryCta}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
