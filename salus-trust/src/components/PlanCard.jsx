import { Link } from 'react-router-dom';
import { Check, ArrowRight, Star } from 'lucide-react';

export default function PlanCard({ plan, featured = false }) {
  return (
    <div
      className={`relative rounded-2xl p-8 transition-all duration-300 hover:shadow-xl ${
        featured
          ? 'bg-primary-600 text-white shadow-xl scale-[1.02] border-2 border-primary-400'
          : 'bg-white border border-slate-200 shadow-md hover:-translate-y-1'
      }`}
    >
      {featured && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-secondary-500 text-white px-4 py-1 rounded-full text-xs font-bold flex items-center gap-1">
          <Star size={12} /> Most Popular
        </div>
      )}

      <div className="mb-6">
        <h3
          className={`text-xl font-bold mb-2 font-[var(--font-heading)] ${
            featured ? 'text-white' : 'text-slate-800'
          }`}
        >
          {plan.name}
        </h3>
        <p className={`text-sm ${featured ? 'text-primary-100' : 'text-slate-500'}`}>
          {plan.description}
        </p>
      </div>

      <div className="mb-6">
        <div className="flex items-baseline gap-1">
          <span className={`text-3xl font-extrabold ${featured ? 'text-white' : 'text-primary-600'}`}>
            {plan.price}
          </span>
          <span className={`text-sm ${featured ? 'text-primary-200' : 'text-slate-500'}`}>
            {plan.period}
          </span>
        </div>
        <p className={`text-xs mt-1 ${featured ? 'text-primary-200' : 'text-slate-400'}`}>
          [CLIENT TO CONFIRM]
        </p>
      </div>

      <ul className="space-y-3 mb-8">
        {plan.features.map((feature, i) => (
          <li key={i} className="flex items-start gap-3 text-sm">
            <Check
              size={16}
              className={`shrink-0 mt-0.5 ${featured ? 'text-secondary-300' : 'text-accent-500'}`}
            />
            <span className={featured ? 'text-primary-50' : 'text-slate-600'}>{feature}</span>
          </li>
        ))}
      </ul>

      <Link
        to="/contact"
        className={`w-full justify-center text-sm ${
          featured
            ? 'btn-accent'
            : 'btn-primary'
        }`}
      >
        Get Started
        <ArrowRight size={16} />
      </Link>
    </div>
  );
}
