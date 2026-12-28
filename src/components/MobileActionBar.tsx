import React, { memo, useCallback } from 'react';
import { Phone, Calendar, MessageCircle } from 'lucide-react';
import { getWhatsAppUrl, scrollToSection } from '../lib/scroll';

const MobileActionBar: React.FC = memo(() => {
  const openWhatsApp = useCallback(() => {
    window.open(getWhatsAppUrl('+971545730050'), '_blank', 'noopener,noreferrer');
  }, []);

  return (
    <div
      className="fixed bottom-0 inset-x-0 z-40 lg:hidden pointer-events-none"
      role="navigation"
      aria-label="Quick actions"
    >
      <div className="pointer-events-auto mx-3 mb-3 sm:mx-4 sm:mb-4 rounded-2xl border border-border/80 dark:border-border-dark/80 bg-card/95 dark:bg-card-dark/95 backdrop-blur-md shadow-xl dark:shadow-dark-xl safe-bottom animate-slide-up-bar">
        <div className="grid grid-cols-3 divide-x divide-border dark:divide-border-dark">
          <a
            href="tel:+971545730050"
            className="flex flex-col items-center justify-center gap-1 py-3 min-h-[56px] text-foreground dark:text-foreground-dark hover:bg-muted/70 dark:hover:bg-muted-dark/70 transition-colors rounded-l-2xl"
          >
            <Phone size={18} className="text-primary" aria-hidden="true" />
            <span className="text-[11px] font-semibold tracking-wide">Call</span>
          </a>
          <button
            type="button"
            onClick={openWhatsApp}
            className="flex flex-col items-center justify-center gap-1 py-3 min-h-[56px] text-foreground dark:text-foreground-dark hover:bg-muted/70 dark:hover:bg-muted-dark/70 transition-colors"
          >
            <MessageCircle size={18} className="text-primary" aria-hidden="true" />
            <span className="text-[11px] font-semibold tracking-wide">WhatsApp</span>
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('booking')}
            className="flex flex-col items-center justify-center gap-1 py-3 min-h-[56px] text-foreground dark:text-foreground-dark hover:bg-muted/70 dark:hover:bg-muted-dark/70 transition-colors rounded-r-2xl"
          >
            <Calendar size={18} className="text-primary" aria-hidden="true" />
            <span className="text-[11px] font-semibold tracking-wide">Book</span>
          </button>
        </div>
      </div>
    </div>
  );
});

MobileActionBar.displayName = 'MobileActionBar';

export default MobileActionBar;
