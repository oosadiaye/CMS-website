import { useEffect } from 'react';
import { CheckCircle, XCircle, X } from 'lucide-react';

export default function Toast({ message, type = 'success', onClose, duration = 4000 }) {
  useEffect(() => {
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [onClose, duration]);

  return (
    <div className="fixed bottom-6 right-6 z-[100] animate-fade-in-up">
      <div
        className={`flex items-center gap-3 px-5 py-4 rounded-lg shadow-xl border ${
          type === 'success'
            ? 'bg-accent-50 border-accent-200 text-accent-600'
            : 'bg-red-50 border-red-200 text-red-600'
        }`}
      >
        {type === 'success' ? <CheckCircle size={20} /> : <XCircle size={20} />}
        <span className="text-sm font-medium">{message}</span>
        <button onClick={onClose} className="ml-2 hover:opacity-70 transition-opacity cursor-pointer">
          <X size={16} />
        </button>
      </div>
    </div>
  );
}
