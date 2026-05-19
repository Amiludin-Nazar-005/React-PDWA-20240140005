import { useEffect } from 'react';

export default function Toast({ message, type = 'success', onClose }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const colors = {
    success: 'border-pubg-green bg-pubg-green/10 text-pubg-green',
    error: 'border-pubg-red bg-pubg-red/10 text-pubg-red',
    info: 'border-pubg-accent bg-pubg-accent/10 text-pubg-accent',
  };

  const icons = {
    success: '✓',
    error: '✗',
    info: 'ℹ',
  };

  return (
    <div className={`fixed bottom-6 right-6 z-[100] animate-slide-up border rounded-xl px-5 py-4 
      flex items-center gap-3 shadow-2xl backdrop-blur-md min-w-[280px] ${colors[type]}`}>
      <div className="w-8 h-8 rounded-full border-2 border-current flex items-center justify-center font-bold text-sm flex-shrink-0">
        {icons[type]}
      </div>
      <span className="font-rajdhani font-semibold text-sm">{message}</span>
      <button onClick={onClose} className="ml-auto opacity-60 hover:opacity-100 text-lg leading-none">×</button>
    </div>
  );
}
