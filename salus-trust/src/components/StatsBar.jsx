import { useEffect, useState, useRef } from 'react';
import { Building2, Users, Stethoscope, Clock } from 'lucide-react';

const stats = [
  { icon: Building2, value: 500, suffix: '+', label: 'Network Hospitals', color: 'text-primary-600' },
  { icon: Users, value: 100000, suffix: '+', label: 'Enrollees Served', color: 'text-secondary-500' },
  { icon: Stethoscope, value: 2000, suffix: '+', label: 'Healthcare Providers', color: 'text-accent-500' },
  { icon: Clock, value: 24, suffix: '/7', label: 'Support Available', color: 'text-primary-500' },
];

function AnimatedCounter({ target, suffix, shouldAnimate }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!shouldAnimate) return;
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [target, shouldAnimate]);

  const formatted = count >= 1000 ? `${(count / 1000).toFixed(count >= 10000 ? 0 : 0)}K` : count.toLocaleString();
  const display = count >= 100000 ? '100K' : count >= 1000 ? `${Math.floor(count / 1000)}K` : count;

  return (
    <span>
      {display}
      {suffix}
    </span>
  );
}

export default function StatsBar() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="bg-primary-600 py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map(({ icon: Icon, value, suffix, label, color }, index) => (
            <div
              key={index}
              className="text-center"
              style={{
                animation: visible ? `fadeInUp 0.6s ease-out ${index * 0.15}s both` : 'none',
              }}
            >
              <div className="w-14 h-14 bg-white/10 rounded-xl flex items-center justify-center mx-auto mb-3">
                <Icon size={28} className="text-white" />
              </div>
              <div className="text-3xl md:text-4xl font-extrabold text-white mb-1 font-[var(--font-heading)]">
                <AnimatedCounter target={value} suffix={suffix} shouldAnimate={visible} />
              </div>
              <p className="text-primary-100 text-sm font-medium">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
