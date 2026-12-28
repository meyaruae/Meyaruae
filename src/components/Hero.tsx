import React, { useCallback, memo, useState, useEffect } from 'react';
import { Button } from './ui/button';
import {
  ArrowRight,
  MapPin,
  Pill,
  Stethoscope,
  Dog,
  Wrench,
  Mountain,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { scrollToSection } from '../lib/scroll';

const DIVISIONS: { id: string; label: string; short: string; icon: LucideIcon }[] = [
  { id: 'human-pharmaceutical', label: 'Pharmaceuticals', short: 'Pharma', icon: Pill },
  { id: 'medical-equipment', label: 'Medical Devices', short: 'Medical', icon: Stethoscope },
  { id: 'veterinary-pharmaceuticals', label: 'Veterinary', short: 'Vet', icon: Dog },
  { id: 'maintenance-services', label: 'Maintenance', short: 'Maintain', icon: Wrench },
  { id: 'mining-supplies', label: 'Mining Supplies', short: 'Mining', icon: Mountain },
];

const Hero: React.FC = memo(() => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const go = useCallback((id: string) => scrollToSection(id), []);

  const goDivision = useCallback((divisionId: string) => {
    window.location.hash = divisionId;
    scrollToSection('divisions');
  }, []);

  useEffect(() => {
    const img = new Image();
    img.onload = () => setImageLoaded(true);
    img.src =
      'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1770&auto=format&fit=crop';
  }, []);

  return (
    <section
      id="home"
      aria-label="MEYAR introduction"
      className="relative min-h-[100svh] sm:min-h-[700px] lg:min-h-[760px] flex flex-col text-white overflow-hidden"
    >
      <div
        className={`absolute inset-0 bg-cover bg-center bg-no-repeat bg-ink transition-opacity duration-700 ${
          imageLoaded ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          backgroundImage: imageLoaded
            ? 'url(https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1770&auto=format&fit=crop)'
            : 'none',
        }}
      />
      {!imageLoaded && <div className="absolute inset-0 bg-ink animate-pulse" />}

      <div className="absolute inset-0 bg-gradient-to-b from-ink/55 via-ink/70 to-ink" />
      <div
        className="absolute inset-y-0 right-0 w-1/2 bg-gradient-to-l from-primary/15 to-transparent hidden sm:block"
        aria-hidden="true"
      />

      <div className="relative z-10 container w-full flex-1 flex flex-col justify-center pt-10 pb-4 sm:py-16 lg:py-20">
        <div className="max-w-3xl">
          <div
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 backdrop-blur-sm px-3 py-1.5 mb-4 sm:mb-6 animate-fade-in-up"
            style={{ animationDelay: '0ms' }}
          >
            <MapPin size={14} className="text-primary shrink-0" aria-hidden="true" />
            <span className="text-[11px] sm:text-xs font-medium text-white/90 tracking-wide">
              Abu Dhabi · UAE
            </span>
          </div>

          <p
            className="text-primary text-3xl sm:text-4xl md:text-5xl font-extrabold mb-2.5 sm:mb-4 tracking-tight animate-fade-in-up"
            style={{ animationDelay: '80ms' }}
          >
            MEYAR
          </p>

          <h1
            className="text-[1.55rem] leading-[1.12] sm:text-4xl md:text-5xl lg:text-[3.5rem] font-bold mb-3 sm:mb-5 tracking-tight text-balance animate-fade-in-up"
            style={{ animationDelay: '160ms' }}
          >
            Reliable supply and maintenance across healthcare and industry
          </h1>

          <p
            className="text-sm sm:text-lg text-white/80 max-w-xl leading-relaxed mb-5 sm:mb-8 text-pretty animate-fade-in-up"
            style={{ animationDelay: '240ms' }}
          >
            Pharmaceuticals, medical equipment, veterinary products, facility maintenance, and mining supplies — compliance-minded sourcing from Abu Dhabi.
          </p>

          <div
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 animate-fade-in-up"
            style={{ animationDelay: '320ms' }}
          >
            <Button
              size="lg"
              className="w-full sm:w-auto min-h-[48px] bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg group px-7 text-sm sm:text-base font-semibold"
              onClick={() => go('divisions')}
            >
              Explore Divisions
              <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              size="lg"
              className="w-full sm:w-auto min-h-[48px] bg-transparent border border-white/35 text-white hover:bg-white hover:text-ink px-7 text-sm sm:text-base font-semibold"
              onClick={() => go('contact')}
            >
              Contact Us
            </Button>
          </div>
        </div>
      </div>

      {/* Division strip — raised above fold / mobile action bar */}
      <nav
        aria-label="Business divisions"
        className="relative z-10 w-full px-3 sm:px-6 lg:px-8 pb-[5.25rem] sm:pb-6 lg:pb-8 animate-fade-in-up"
        style={{ animationDelay: '400ms' }}
      >
        <div className="mx-auto max-w-6xl rounded-2xl border border-white/15 bg-black/45 backdrop-blur-md shadow-2xl overflow-hidden">
          {/* Mobile: compact 5-up icon grid */}
          <ul className="grid grid-cols-5 sm:hidden">
            {DIVISIONS.map(({ id, short, icon: Icon }) => (
              <li key={id} className="border-r border-white/10 last:border-r-0">
                <button
                  type="button"
                  onClick={() => goDivision(id)}
                  className="flex w-full flex-col items-center justify-center gap-1.5 px-1 py-3.5 text-center active:bg-white/10 transition-colors min-h-[72px]"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/20 text-primary">
                    <Icon size={15} aria-hidden="true" />
                  </span>
                  <span className="text-[10px] font-semibold leading-tight text-white/85">
                    {short}
                  </span>
                </button>
              </li>
            ))}
          </ul>

          {/* Desktop / tablet: full labels */}
          <ul className="hidden sm:grid sm:grid-cols-5 divide-x divide-white/10">
            {DIVISIONS.map(({ id, label, icon: Icon }) => (
              <li key={id}>
                <button
                  type="button"
                  onClick={() => goDivision(id)}
                  className="group relative flex w-full flex-col items-center justify-center gap-2 px-3 py-4 lg:py-5 text-center transition-colors hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset"
                >
                  <span
                    className="absolute inset-x-0 bottom-0 h-0.5 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform origin-center"
                    aria-hidden="true"
                  />
                  <span className="flex h-9 w-9 lg:h-10 lg:w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 group-hover:border-primary/50 group-hover:bg-primary/15 group-hover:text-primary transition-colors">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <span className="text-[11px] lg:text-xs font-semibold tracking-wide text-white/75 group-hover:text-white transition-colors">
                    {label}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </section>
  );
});

Hero.displayName = 'Hero';

export default Hero;
