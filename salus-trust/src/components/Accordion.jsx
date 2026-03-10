import { useState, useId } from 'react';
import { ChevronDown } from 'lucide-react';

export function AccordionItem({ question, answer, isOpen, onClick }) {
  const id = useId();
  const headingId = `accordion-heading-${id}`;
  const panelId = `accordion-panel-${id}`;

  return (
    <div className="border border-slate-200 rounded-lg overflow-hidden transition-all">
      <button
        id={headingId}
        onClick={onClick}
        aria-expanded={isOpen}
        aria-controls={panelId}
        className={`w-full flex items-center justify-between p-5 text-left transition-colors cursor-pointer ${
          isOpen ? 'bg-primary-50' : 'bg-white hover:bg-slate-50'
        }`}
      >
        <span className={`font-semibold text-sm md:text-base pr-4 ${isOpen ? 'text-primary-600' : 'text-slate-800'}`}>
          {question}
        </span>
        <ChevronDown
          size={20}
          aria-hidden="true"
          className={`shrink-0 transition-transform duration-300 ${
            isOpen ? 'rotate-180 text-primary-600' : 'text-slate-400'
          }`}
        />
      </button>
      <div
        id={panelId}
        role="region"
        aria-labelledby={headingId}
        className={`overflow-hidden transition-all duration-300 ${
          isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="p-5 pt-0 text-sm text-slate-600 leading-relaxed">{answer}</div>
      </div>
    </div>
  );
}

export default function Accordion({ items }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="space-y-3">
      {items.map((item, index) => (
        <AccordionItem
          key={index}
          question={item.question}
          answer={item.answer}
          isOpen={openIndex === index}
          onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
        />
      ))}
    </div>
  );
}
