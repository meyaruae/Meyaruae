import React from 'react';
import { Zap, CalendarCheck, Award, ShieldCheck } from 'lucide-react';
import Reveal from './Reveal';

const reasons = [
  {
    icon: Zap,
    title: 'Rapid Response',
    description: 'Fast repairs and responsive support to minimize downtime and keep operations running smoothly.',
  },
  {
    icon: CalendarCheck,
    title: 'Preventive Care',
    description: 'Proactive maintenance plans that extend equipment life and help prevent costly breakdowns.',
  },
  {
    icon: Award,
    title: 'Expert Technicians',
    description: 'Certified specialists skilled across commercial systems with professional technical precision.',
  },
  {
    icon: ShieldCheck,
    title: 'Compliance Focus',
    description: 'Quality-minded sourcing and service aligned with applicable standards for safer, more reliable outcomes.',
  },
];

const WhyChooseUs: React.FC = () => {
  return (
    <section
      id="why-choose-us"
      aria-labelledby="why-choose-heading"
      className="section-shell bg-ink text-white"
    >
      <div className="absolute inset-0 opacity-30 pointer-events-none" aria-hidden="true">
        <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-primary/40 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-primary/20 blur-3xl" />
      </div>

      <div className="container relative z-10">
        <Reveal>
          <header className="mb-10 sm:mb-14 max-w-2xl">
            <div className="inline-flex items-center bg-primary text-primary-foreground px-4 py-1.5 rounded-full text-xs font-semibold mb-4">
              Why Choose Us
            </div>
            <h2 id="why-choose-heading" className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 tracking-tight text-balance">
              Four pillars that set Meyar apart
            </h2>
            <p className="text-sm sm:text-base text-white/70 leading-relaxed">
              Practical strengths that support kitchens, healthcare partners, and industrial clients alike.
            </p>
          </header>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 mb-10 sm:mb-12">
          {reasons.map((reason, index) => (
            <Reveal key={reason.title} delay={index * 80}>
              <div className="group h-full rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 backdrop-blur-sm p-5 sm:p-7 transition-colors">
                <div className="flex items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                    <reason.icon size={22} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-primary mb-1 tracking-wider uppercase">
                      0{index + 1}
                    </p>
                    <h3 className="text-lg sm:text-xl font-semibold mb-2 tracking-tight">{reason.title}</h3>
                    <p className="text-sm text-white/65 leading-relaxed">{reason.description}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <div className="rounded-2xl border border-primary/40 bg-primary/10 px-6 py-7 sm:px-8 sm:py-8 text-center sm:text-left">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary mb-2">
              Partner With Excellence
            </p>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed max-w-3xl">
              When you choose Meyar, you gain a partner invested in reliability — clear communication, accountable delivery, and long-term operational support.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default WhyChooseUs;
