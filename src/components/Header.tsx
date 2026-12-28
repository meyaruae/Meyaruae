import React, { useState, useEffect, useCallback, memo, useRef } from 'react';
import { Button } from './ui/button';
import { Menu, X, Phone, Mail, Sun, Moon } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { getWhatsAppUrl, scrollToSection as scrollTo } from '../lib/scroll';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'divisions', label: 'Divisions' },
  { id: 'services', label: 'Services' },
  { id: 'contact', label: 'Contact' },
] as const;

const Header: React.FC = memo(() => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeId, setActiveId] = useState('home');
  const { theme, toggleTheme } = useTheme();
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const ids = NAV_ITEMS.map((item) => item.id);

    const updateFromScroll = () => {
      setIsScrolled(window.scrollY > 8);

      // Account for sticky nav + top bar so the active item matches what's in view
      const topBar = document.getElementById('site-topbar');
      const nav = document.getElementById('site-nav');
      const offset = (topBar?.offsetHeight ?? 0) + (nav?.offsetHeight ?? 64) + 24;

      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top - offset <= 0) {
          current = id;
        }
      }
      setActiveId((prev) => (prev === current ? prev : current));
    };

    updateFromScroll();
    window.addEventListener('scroll', updateFromScroll, { passive: true });
    window.addEventListener('resize', updateFromScroll);

    // Lazy sections mount after first paint — re-check a few times
    const timers = [300, 800, 1600].map((ms) => window.setTimeout(updateFromScroll, ms));

    return () => {
      window.removeEventListener('scroll', updateFromScroll);
      window.removeEventListener('resize', updateFromScroll);
      timers.forEach(clearTimeout);
    };
  }, []);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
      closeButtonRef.current?.focus();
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  useEffect(() => {
    if (!isMenuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isMenuOpen]);

  const go = useCallback((sectionId: string) => {
    setActiveId(sectionId);
    scrollTo(sectionId, () => setIsMenuOpen(false));
  }, []);

  const handleEmailClick = useCallback((email: string) => {
    window.open(`mailto:${email}`, '_self');
  }, []);

  return (
    <>
      {/* Top contact strip */}
      <div
        id="site-topbar"
        className="bg-primary text-primary-foreground safe-top"
      >
        {/* Mobile: single-row scrollable chips */}
        <div className="lg:hidden relative">
          <div
            className="pointer-events-none absolute inset-y-0 left-0 w-6 z-[1] bg-gradient-to-r from-primary to-transparent"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-y-0 right-0 w-8 z-[1] bg-gradient-to-l from-primary to-transparent"
            aria-hidden="true"
          />
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar px-3 py-2 snap-x snap-mandatory">
            <a
              href="tel:+971545730050"
              className="snap-start shrink-0 inline-flex items-center gap-1.5 rounded-full bg-white/15 hover:bg-white/25 active:bg-white/30 px-3 py-1.5 text-[11px] font-medium min-h-[32px] transition-colors"
            >
              <Phone size={12} className="shrink-0 opacity-90" aria-hidden="true" />
              <span>+971 54 573 0050</span>
            </a>
            <a
              href="tel:+971554456700"
              className="snap-start shrink-0 inline-flex items-center gap-1.5 rounded-full bg-white/15 hover:bg-white/25 active:bg-white/30 px-3 py-1.5 text-[11px] font-medium min-h-[32px] transition-colors"
            >
              <Phone size={12} className="shrink-0 opacity-90" aria-hidden="true" />
              <span>+971 55 445 6700</span>
            </a>
            <button
              type="button"
              onClick={() => handleEmailClick('service@meyaruae.com')}
              className="snap-start shrink-0 inline-flex items-center gap-1.5 rounded-full bg-white/15 hover:bg-white/25 active:bg-white/30 px-3 py-1.5 text-[11px] font-medium min-h-[32px] transition-colors"
            >
              <Mail size={12} className="shrink-0 opacity-90" aria-hidden="true" />
              <span>service@meyaruae.com</span>
            </button>
            <button
              type="button"
              onClick={() => handleEmailClick('Vidyuth@meyaruae.com')}
              className="snap-start shrink-0 inline-flex items-center gap-1.5 rounded-full bg-white/15 hover:bg-white/25 active:bg-white/30 px-3 py-1.5 text-[11px] font-medium min-h-[32px] transition-colors"
            >
              <Mail size={12} className="shrink-0 opacity-90" aria-hidden="true" />
              <span>Vidyuth@meyaruae.com</span>
            </button>
          </div>
        </div>

        {/* Desktop / tablet */}
        <div className="hidden lg:block py-2">
          <div className="container">
            <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-1.5 text-xs md:text-sm">
              <a
                href={getWhatsAppUrl('+971545730050')}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 hover:opacity-80 transition-opacity min-h-[32px]"
              >
                <Phone size={13} className="shrink-0" aria-hidden="true" />
                <span>+971-545730050</span>
              </a>
              <a
                href={getWhatsAppUrl('+971554456700')}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 hover:opacity-80 transition-opacity min-h-[32px]"
              >
                <Phone size={13} className="shrink-0" aria-hidden="true" />
                <span>+971 55 445 6700</span>
              </a>
              <button
                type="button"
                onClick={() => handleEmailClick('service@meyaruae.com')}
                className="flex items-center gap-1.5 hover:opacity-80 transition-opacity min-h-[32px] text-left"
              >
                <Mail size={13} className="shrink-0" aria-hidden="true" />
                <span>service@meyaruae.com</span>
              </button>
              <button
                type="button"
                onClick={() => handleEmailClick('Vidyuth@meyaruae.com')}
                className="flex items-center gap-1.5 hover:opacity-80 transition-opacity min-h-[32px] text-left"
              >
                <Mail size={13} className="shrink-0" aria-hidden="true" />
                <span>Vidyuth@meyaruae.com</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <header
        id="site-nav"
        className={`sticky top-0 z-50 bg-background/95 dark:bg-background-dark/95 backdrop-blur-md border-b border-border dark:border-border-dark transition-shadow duration-300 ${
          isScrolled ? 'shadow-md dark:shadow-dark-md' : ''
        }`}
      >
        <div className="container">
          <div className="flex items-center justify-between h-14 sm:h-16 lg:h-[4.5rem]">
            <button
              type="button"
              className="text-xl sm:text-2xl lg:text-[1.75rem] font-extrabold text-primary hover:opacity-80 transition-opacity tracking-tight"
              onClick={() => go('home')}
              aria-label="MEYAR home"
            >
              MEYAR
            </button>

            <nav className="hidden lg:flex items-center gap-1 xl:gap-1.5" aria-label="Primary">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => go(item.id)}
                    className={`relative px-3 xl:px-3.5 py-2 text-sm xl:text-[0.95rem] font-medium rounded-lg transition-colors ${
                      isActive
                        ? 'text-primary bg-primary/10'
                        : 'text-foreground dark:text-foreground-dark hover:text-primary hover:bg-muted/70 dark:hover:bg-muted-dark/70'
                    }`}
                    aria-current={isActive ? 'true' : undefined}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>

            <div className="hidden lg:flex items-center gap-3">
              <button
                type="button"
                onClick={toggleTheme}
                className="p-2.5 rounded-xl bg-muted dark:bg-muted-dark hover:bg-muted-foreground/15 dark:hover:bg-white/10 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
                aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
              >
                {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
              </button>
              <Button
                onClick={() => go('booking')}
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-5 h-11 font-semibold rounded-xl"
              >
                Book Now
              </Button>
            </div>

            <div className="lg:hidden flex items-center gap-1.5">
              <button
                type="button"
                onClick={toggleTheme}
                className="p-2.5 rounded-xl bg-muted dark:bg-muted-dark min-h-[44px] min-w-[44px] flex items-center justify-center"
                aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
              >
                {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
              </button>
              <button
                type="button"
                className="p-2.5 rounded-xl bg-muted dark:bg-muted-dark min-h-[44px] min-w-[44px] flex items-center justify-center"
                onClick={() => setIsMenuOpen(true)}
                aria-label="Open menu"
                aria-expanded={isMenuOpen}
                aria-controls="mobile-menu"
              >
                <Menu size={22} />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile drawer */}
        {isMenuOpen && (
          <div className="lg:hidden fixed inset-0 z-[120]" id="mobile-menu" role="dialog" aria-modal="true" aria-label="Navigation menu">
            <button
              type="button"
              className="absolute inset-0 bg-black/55 backdrop-blur-[2px]"
              aria-label="Close menu overlay"
              onClick={() => setIsMenuOpen(false)}
            />
            <div className="absolute top-0 right-0 h-full w-[min(100%,22rem)] bg-background dark:bg-background-dark shadow-2xl border-l border-border dark:border-border-dark flex flex-col animate-slide-in-right safe-top safe-bottom">
              <div className="flex items-center justify-between h-14 sm:h-16 px-4 border-b border-border dark:border-border-dark shrink-0">
                <span className="text-xl font-extrabold text-primary tracking-tight">MEYAR</span>
                <button
                  ref={closeButtonRef}
                  type="button"
                  className="p-2.5 rounded-xl bg-muted dark:bg-muted-dark min-h-[44px] min-w-[44px] flex items-center justify-center"
                  onClick={() => setIsMenuOpen(false)}
                  aria-label="Close menu"
                >
                  <X size={22} />
                </button>
              </div>

              <nav className="flex-1 overflow-y-auto px-4 py-5" aria-label="Mobile">
                <ul className="space-y-1">
                  {NAV_ITEMS.map((item) => {
                    const isActive = activeId === item.id;
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => go(item.id)}
                          className={`w-full text-left px-4 py-3.5 rounded-xl text-base font-medium transition-colors min-h-[48px] ${
                            isActive
                              ? 'bg-primary/10 text-primary'
                              : 'text-foreground dark:text-foreground-dark hover:bg-muted dark:hover:bg-muted-dark hover:text-primary'
                          }`}
                          aria-current={isActive ? 'true' : undefined}
                        >
                          {item.label}
                        </button>
                      </li>
                    );
                  })}
                </ul>

                <div className="mt-6 space-y-3 border-t border-border dark:border-border-dark pt-6">
                  <a
                    href={getWhatsAppUrl('+971545730050')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 px-4 py-3 rounded-xl bg-muted/80 dark:bg-muted-dark/80 text-sm font-medium"
                  >
                    <Phone size={16} className="text-primary" />
                    +971-545730050
                  </a>
                  <button
                    type="button"
                    onClick={() => handleEmailClick('service@meyaruae.com')}
                    className="flex items-center gap-3 w-full px-4 py-3 rounded-xl bg-muted/80 dark:bg-muted-dark/80 text-sm font-medium text-left"
                  >
                    <Mail size={16} className="text-primary" />
                    service@meyaruae.com
                  </button>
                </div>
              </nav>

              <div className="p-4 border-t border-border dark:border-border-dark shrink-0">
                <Button
                  onClick={() => go('booking')}
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground h-12 text-base font-semibold rounded-xl"
                >
                  Book Now
                </Button>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
});

Header.displayName = 'Header';

export default Header;
