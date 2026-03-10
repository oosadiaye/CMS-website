import { useEffect, useRef } from 'react';

const defaultPartners = [
  { name: 'Catholic Archdiocese of Lagos', initials: 'CAL' },
  { name: 'St. Nicholas Hospital', initials: 'SNH' },
  { name: 'Holy Cross Hospital', initials: 'HCH' },
  { name: 'Sacred Heart Medical Centre', initials: 'SHM' },
  { name: 'Our Lady of Apostles', initials: 'OLA' },
  { name: 'Catholic Caritas Foundation', initials: 'CCF' },
  { name: 'Mater Misericordiae Hospital', initials: 'MMH' },
  { name: 'Divine Mercy Clinics', initials: 'DMC' },
];

function getInitials(name) {
  return name.split(' ').filter(Boolean).map(w => w[0]).join('').substring(0, 3).toUpperCase();
}

export default function LogoSlider({ brands }) {
  const scrollRef = useRef(null);

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    let animationId;
    let scrollPos = 0;
    const speed = 0.5;

    const animate = () => {
      scrollPos += speed;
      if (scrollPos >= container.scrollWidth / 2) {
        scrollPos = 0;
      }
      container.scrollLeft = scrollPos;
      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);

    const handleMouseEnter = () => cancelAnimationFrame(animationId);
    const handleMouseLeave = () => { animationId = requestAnimationFrame(animate); };

    container.addEventListener('mouseenter', handleMouseEnter);
    container.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      cancelAnimationFrame(animationId);
      container.removeEventListener('mouseenter', handleMouseEnter);
      container.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  const partners = brands
    ? brands.map((b) => ({ name: b.name, initials: getInitials(b.name), logo_url: b.logo_url }))
    : defaultPartners;

  // Double the logos for seamless looping
  const allPartners = [...partners, ...partners];

  return (
    <section className="py-12 md:py-16 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-14">
          {/* Left headline */}
          <div className="lg:w-1/3 shrink-0 text-center lg:text-left">
            <span className="text-primary-600 text-sm font-semibold uppercase tracking-wider">
              Trusted Partners
            </span>
            <h3 className="text-2xl md:text-3xl font-bold mt-2 mb-2">
              Brands That Trust Us
            </h3>
            <p className="text-slate-500 text-sm">
              Partnering with leading healthcare institutions across Nigeria.
            </p>
          </div>

          {/* Right — scrolling logos */}
          <div className="lg:w-2/3 overflow-hidden">
            <div
              ref={scrollRef}
              className="flex gap-8 overflow-hidden"
              style={{ scrollBehavior: 'auto' }}
            >
              {allPartners.map((partner, index) => (
                <div
                  key={index}
                  className="shrink-0 w-[160px] h-[80px] bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-center hover:border-primary-200 hover:bg-primary-50 transition-all group"
                >
                  <div className="text-center">
                    {partner.logo_url ? (
                      <img src={partner.logo_url} alt={partner.name} className="h-10 max-w-[120px] object-contain mx-auto" />
                    ) : (
                      <>
                        <span className="text-lg font-bold text-slate-300 group-hover:text-primary-400 transition-colors">
                          {partner.initials}
                        </span>
                        <p className="text-[9px] text-slate-400 mt-0.5 px-2 leading-tight">
                          {partner.name}
                        </p>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
