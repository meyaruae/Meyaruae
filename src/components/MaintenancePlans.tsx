import React from 'react';
import { Wrench, Calendar, Shield, Check } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import Reveal from './Reveal';
import { scrollToSection } from '../lib/scroll';

type Plan = {
  icon: LucideIcon;
  title: string;
  description: string;
  featured?: boolean;
};

const PLANS: Plan[] = [
  { icon: Wrench, title: 'One-Time Repair', description: 'Ideal for quick fixes and targeted issues' },
  {
    icon: Calendar,
    title: 'Monthly Maintenance',
    description: 'Regular inspections and tune-ups',
    featured: true,
  },
  { icon: Shield, title: 'Annual Contracts', description: 'Full coverage with priority support' },
];

const MaintenancePlans: React.FC = () => {
  return (
    <section
      id="maintenance-plans"
      aria-labelledby="plans-heading"
      className="section-shell bg-muted/60 dark:bg-muted-dark/50"
    >
      <div className="container">
        <Reveal>
          <header className="text-center mb-10 sm:mb-12">
            <div className="section-eyebrow">Maintenance Plans</div>
            <h2 id="plans-heading" className="section-title">
              Plans built for uptime
            </h2>
            <p className="section-lead">
              Packages designed to keep commercial kitchens and critical equipment performing all year round.
            </p>
          </header>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 lg:gap-5 items-stretch max-w-5xl mx-auto">
          {PLANS.map((plan, index) => {
            const Icon = plan.icon;
            return (
              <Reveal key={plan.title} delay={index * 100}>
                <div
                  className={`relative h-full rounded-3xl p-6 sm:p-8 flex flex-col ${
                    plan.featured
                      ? 'bg-primary text-primary-foreground shadow-xl md:-translate-y-3 md:scale-[1.02]'
                      : 'bg-card dark:bg-card-dark border border-border dark:border-border-dark'
                  }`}
                >
                  {plan.featured && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 text-[10px] font-bold uppercase tracking-wider bg-ink text-white px-3 py-1 rounded-full">
                      Popular
                    </span>
                  )}
                  <div
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-5 ${
                      plan.featured ? 'bg-black/15' : 'bg-primary text-primary-foreground'
                    }`}
                  >
                    <Icon size={24} aria-hidden="true" />
                  </div>
                  <h3 className="text-xl font-bold mb-2 tracking-tight">{plan.title}</h3>
                  <p
                    className={`text-sm leading-relaxed mb-6 flex-1 ${
                      plan.featured ? 'text-primary-foreground/85' : 'text-muted-foreground dark:text-muted-foreground-dark'
                    }`}
                  >
                    {plan.description}
                  </p>
                  <ul className="space-y-2 mb-6">
                    {['Professional technicians', 'Clear scheduling', 'Quality parts & tools'].map((item) => (
                      <li key={item} className="flex items-center gap-2 text-sm">
                        <Check size={16} className={plan.featured ? 'opacity-90' : 'text-primary'} aria-hidden="true" />
                        <span className={plan.featured ? 'opacity-90' : 'text-muted-foreground dark:text-muted-foreground-dark'}>
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={() => scrollToSection('booking')}
                    className={`mt-auto w-full min-h-[44px] rounded-xl font-semibold text-sm transition-colors ${
                      plan.featured
                        ? 'bg-ink text-white hover:bg-ink/90'
                        : 'bg-primary text-primary-foreground hover:bg-primary/90'
                    }`}
                  >
                    Book this plan
                  </button>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default MaintenancePlans;
