import React, { useEffect, useState, memo } from 'react';
import { ArrowUp } from 'lucide-react';

const BackToTop: React.FC = memo(() => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 480);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed bottom-[5.75rem] lg:bottom-8 right-4 sm:right-6 z-40 h-11 w-11 rounded-full bg-ink dark:bg-primary text-white dark:text-primary-foreground shadow-lg border border-white/10 hover:scale-105 active:scale-95 transition-transform flex items-center justify-center"
    >
      <ArrowUp size={18} aria-hidden="true" />
    </button>
  );
});

BackToTop.displayName = 'BackToTop';

export default BackToTop;
