import React, { memo } from 'react';
import { CheckCircle, ArrowUpRight } from 'lucide-react';
import Reveal from './Reveal';

const WE_PROVIDE_LIST = [
  'ACS',
  'Refrigerators',
  'Freezers',
  'Chillers Ovens',
  'Washing Machines Electrical',
  'Plumbing',
  'AMC For Restaurant Kitchen and Laundry Machines',
];

const WHAT_WE_OFFER_LIST = [
  'Planned Preventative Maintenance',
  'Annual Maintenance Contracts',
  'Kitchen Equipment Maintenance',
  'Specialized HVAC Services',
  'Professional Plumbing Solutions',
];

const SERVICE_DETAILS = [
  { title: 'Appliance Repair', description: 'Ovens, stoves, refrigerators, dishwashers, and more' },
  { title: 'Plumbing Solutions', description: 'Leak repairs, faucet installation, water connections' },
  { title: 'Electrical & Lighting Work', description: 'Wiring, lighting upgrades, safety checks' },
  { title: 'Ventilation & Hood Cleaning', description: 'Keeping your air clean and safe' },
  { title: 'Cabinet & Countertop Repairs', description: 'Restore functionality and style' },
];

const Services: React.FC = memo(() => {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="section-shell bg-background dark:bg-background-dark"
    >
      <div className="container">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mb-10 sm:mb-12">
            <div className="max-w-xl">
              <div className="section-eyebrow">Kitchen Services</div>
              <h2 id="services-heading" className="section-title mb-0">
                We cover everything your kitchen needs
              </h2>
            </div>
            <p className="text-sm sm:text-base text-muted-foreground dark:text-muted-foreground-dark max-w-md leading-relaxed lg:text-right">
              No matter the size of the job, we bring the same level of dedication and attention to detail. For other lines of business, see{' '}
              <a href="#divisions" className="text-primary font-semibold hover:underline underline-offset-4">
                Business Divisions
              </a>
              .
            </p>
          </div>
        </Reveal>

        {/* Asymmetric two-tone panels */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 rounded-3xl overflow-hidden border border-border dark:border-border-dark shadow-sm mb-10 sm:mb-12">
          <Reveal delay={60}>
            <div className="bg-primary text-primary-foreground p-6 sm:p-8 lg:p-10 h-full">
              <h3 className="text-lg sm:text-xl font-bold mb-5 tracking-tight uppercase">We provide</h3>
              <ul className="space-y-3">
                {WE_PROVIDE_LIST.map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <CheckCircle size={18} className="shrink-0 opacity-90" aria-hidden="true" />
                    <span className="text-sm sm:text-base">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="bg-card dark:bg-card-dark p-6 sm:p-8 lg:p-10 h-full">
              <h3 className="text-lg sm:text-xl font-bold mb-5 tracking-tight uppercase text-foreground dark:text-foreground-dark">
                What we offer
              </h3>
              <ul className="space-y-3">
                {WHAT_WE_OFFER_LIST.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle size={18} className="text-primary shrink-0 mt-0.5" aria-hidden="true" />
                    <span className="text-sm sm:text-base text-muted-foreground dark:text-muted-foreground-dark">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* Detail list as linked rows */}
        <div className="divide-y divide-border dark:divide-border-dark border-y border-border dark:border-border-dark">
          {SERVICE_DETAILS.map((service, index) => (
            <Reveal key={service.title} delay={index * 50}>
              <div className="flex items-start sm:items-center justify-between gap-4 py-4 sm:py-5 group">
                <div className="min-w-0">
                  <h4 className="text-sm sm:text-base font-semibold text-foreground dark:text-foreground-dark tracking-tight group-hover:text-primary transition-colors">
                    {service.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-muted-foreground dark:text-muted-foreground-dark mt-0.5">
                    {service.description}
                  </p>
                </div>
                <ArrowUpRight
                  size={18}
                  className="shrink-0 text-muted-foreground group-hover:text-primary transition-colors mt-1 sm:mt-0"
                  aria-hidden="true"
                />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
});

Services.displayName = 'Services';

export default Services;
