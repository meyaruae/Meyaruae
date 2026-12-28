import React, { memo, useState, useEffect, useCallback } from 'react';
import { Pill, Stethoscope, Dog, Wrench, Mountain, CheckCircle } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import Reveal from './Reveal';
import { scrollToSection } from '../lib/scroll';

type ScopeGroup = { title: string; items: string[] };

type Division = {
  id: string;
  icon: LucideIcon;
  title: string;
  shortLabel: string;
  intro: string[];
  scopeLabel: string;
  scopeItems?: string[];
  scopeGroups?: ScopeGroup[];
};

const DIVISIONS: Division[] = [
  {
    id: 'human-pharmaceutical',
    icon: Pill,
    title: 'Human Pharmaceutical',
    shortLabel: 'Pharmaceutical',
    intro: [
      'We specialize in the sourcing and supply of human pharmaceutical products, serving healthcare providers, pharmaceutical distributors, hospitals, pharmacies, and medical institutions.',
      'Our focus is on providing reliable access to quality pharmaceutical products through trusted manufacturers and suppliers, while adhering to applicable regulatory requirements and industry standards.',
    ],
    scopeLabel: 'Our Scope of Supply',
    scopeItems: [
      'Prescription and generic medicines',
      'Branded pharmaceutical products',
      'Over-the-counter (OTC) medicines',
      'Pharmaceutical products for various therapeutic categories',
      'Pharmaceutical sourcing and procurement',
      'International pharmaceutical trading and distribution',
    ],
  },
  {
    id: 'medical-equipment',
    icon: Stethoscope,
    title: 'Medical Equipment & Devices',
    shortLabel: 'Medical',
    intro: [
      'We provide sourcing and supply solutions for medical equipment and devices designed to support healthcare facilities, medical professionals, and healthcare service providers.',
      'We aim to deliver dependable medical solutions through established manufacturers and suppliers, ensuring quality, efficiency, and compliance with applicable standards.',
    ],
    scopeLabel: 'Our Scope of Supply',
    scopeItems: [
      'Hospital and clinical equipment',
      'Diagnostic and monitoring devices',
      'Medical instruments',
      'Laboratory equipment and supplies',
      'Patient care equipment',
      'Medical consumables',
      'Healthcare facility supplies',
    ],
  },
  {
    id: 'veterinary-pharmaceuticals',
    icon: Dog,
    title: 'Veterinary Pharmaceuticals',
    shortLabel: 'Veterinary',
    intro: [
      'We specialize in the sourcing and supply of veterinary pharmaceutical products for animal healthcare, livestock management, veterinary clinics, farms, and animal health distributors.',
      'Our product portfolio focuses on supporting animal health and well-being through reliable sourcing from qualified manufacturers and suppliers.',
    ],
    scopeLabel: 'Our Scope of Supply',
    scopeItems: [
      'Veterinary medicines',
      'Livestock pharmaceuticals',
      'Camel and equine medicines',
      'Veterinary antibiotics',
      'Antiparasitic products',
      'Animal health supplements',
      'Veterinary vaccines, subject to applicable licensing and regulatory requirements',
    ],
  },
  {
    id: 'maintenance-services',
    icon: Wrench,
    title: 'Maintenance Services',
    shortLabel: 'Maintenance',
    intro: [
      'We provide maintenance and technical support solutions aimed at ensuring the reliability, efficiency, and operational performance of equipment and facilities.',
      'Our approach focuses on dependable service delivery, timely response, and professional technical support tailored to client requirements.',
    ],
    scopeLabel: 'Our Scope of Services',
    scopeItems: [
      'Preventive maintenance',
      'Corrective maintenance',
      'Equipment inspection and servicing',
      'Technical troubleshooting',
      'Repair and replacement services',
      'Industrial equipment maintenance',
      'Maintenance support for commercial and industrial facilities',
    ],
  },
  {
    id: 'mining-supplies',
    icon: Mountain,
    title: 'Mining Supplies',
    shortLabel: 'Mining',
    intro: [
      'We provide sourcing and supply solutions for the mining, mineral processing, and industrial sectors. Our division supports mining operations with essential equipment, chemicals, and industrial materials required for efficient and reliable operations.',
      'Through our sourcing network, we aim to connect clients with dependable manufacturers and suppliers while offering solutions tailored to operational requirements.',
    ],
    scopeLabel: 'Our Scope of Supply',
    scopeGroups: [
      {
        title: 'Mining Equipment',
        items: [
          'Mining machinery and equipment',
          'Mineral processing equipment',
          'Pumps and pumping systems',
          'Industrial tools and accessories',
          'Spare parts and components',
        ],
      },
      {
        title: 'Mining & Industrial Chemicals',
        items: [
          'Mineral processing chemicals',
          'Flotation reagents',
          'Industrial chemical supplies',
          'Water treatment chemicals',
          'Process chemicals, subject to applicable regulations',
        ],
      },
      {
        title: 'Industrial Supplies',
        items: [
          'Industrial consumables',
          'Mechanical components',
          'Valves, pipes, and fittings',
          'Electrical and instrumentation supplies',
          'Safety equipment and protective materials',
          'Heavy-duty industrial spare parts',
        ],
      },
    ],
  },
];

const ScopeList: React.FC<{ items: string[]; columns?: boolean }> = ({ items, columns }) => (
  <ul className={columns ? 'grid sm:grid-cols-2 gap-x-6 gap-y-2.5' : 'space-y-2.5'}>
    {items.map((item) => (
      <li key={item} className="flex items-start gap-2.5 text-sm leading-snug">
        <CheckCircle size={16} className="text-primary shrink-0 mt-0.5" aria-hidden="true" />
        <span className="text-muted-foreground dark:text-muted-foreground-dark">{item}</span>
      </li>
    ))}
  </ul>
);

const BusinessDivisions: React.FC = memo(() => {
  const [activeId, setActiveId] = useState(DIVISIONS[0].id);
  const active = DIVISIONS.find((d) => d.id === activeId) ?? DIVISIONS[0];
  const ActiveIcon = active.icon;

  const select = useCallback((id: string) => {
    setActiveId(id);
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', `#${id}`);
    }
  }, []);

  useEffect(() => {
    const syncFromHash = () => {
      const id = window.location.hash.replace(/^#/, '');
      if (DIVISIONS.some((d) => d.id === id)) setActiveId(id);
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  return (
    <section
      id="divisions"
      aria-labelledby="divisions-heading"
      className="section-shell bg-muted/40 dark:bg-muted-dark/30"
    >
      <div className="container">
        <Reveal>
          <header className="text-center mb-8 sm:mb-10 max-w-2xl mx-auto">
            <div className="section-eyebrow">Our Business Divisions</div>
            <h2 id="divisions-heading" className="section-title">
              Explore our lines of business
            </h2>
            <p className="section-lead">
              Select a division to view sourcing scope, services, and sector coverage in full.
            </p>
          </header>
        </Reveal>

        {/* Mobile / tablet: chip selector */}
        <Reveal delay={60}>
          <div
            className="lg:hidden flex gap-2 overflow-x-auto no-scrollbar pb-4 -mx-1 px-1"
            role="tablist"
            aria-label="Business divisions"
          >
            {DIVISIONS.map((division) => {
              const selected = division.id === activeId;
              return (
                <button
                  key={division.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => select(division.id)}
                  className={`shrink-0 inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs sm:text-sm font-semibold min-h-[40px] border transition-colors ${
                    selected
                      ? 'bg-primary text-primary-foreground border-primary'
                      : 'bg-card dark:bg-card-dark border-border dark:border-border-dark text-foreground dark:text-foreground-dark'
                  }`}
                >
                  <division.icon size={14} aria-hidden="true" />
                  {division.shortLabel}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Desktop: sidebar + detail */}
        <Reveal delay={100}>
          <div className="rounded-3xl border border-border dark:border-border-dark bg-card dark:bg-card-dark shadow-sm overflow-hidden">
            <div className="grid lg:grid-cols-12 min-h-[28rem]">
              {/* Sidebar — desktop only */}
              <nav
                className="hidden lg:flex lg:col-span-4 xl:col-span-3 flex-col border-r border-border dark:border-border-dark bg-muted/40 dark:bg-muted-dark/40"
                aria-label="Division list"
              >
                {DIVISIONS.map((division) => {
                  const selected = division.id === activeId;
                  return (
                    <button
                      key={division.id}
                      type="button"
                      onClick={() => select(division.id)}
                      className={`flex items-center gap-3 text-left px-5 py-4 border-b border-border dark:border-border-dark last:border-b-0 transition-colors min-h-[64px] ${
                        selected
                          ? 'bg-card dark:bg-card-dark border-l-4 border-l-primary'
                          : 'border-l-4 border-l-transparent hover:bg-card/70 dark:hover:bg-card-dark/50'
                      }`}
                      aria-current={selected ? 'true' : undefined}
                    >
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                          selected ? 'bg-primary text-primary-foreground' : 'bg-primary/15 text-primary'
                        }`}
                      >
                        <division.icon size={18} aria-hidden="true" />
                      </span>
                      <span
                        className={`min-w-0 block text-sm font-semibold leading-snug ${
                          selected
                            ? 'text-foreground dark:text-foreground-dark'
                            : 'text-muted-foreground dark:text-muted-foreground-dark'
                        }`}
                      >
                        {division.title}
                      </span>
                    </button>
                  );
                })}
              </nav>

              {/* Detail panel */}
              <article
                key={active.id}
                className="lg:col-span-8 xl:col-span-9 p-5 sm:p-8 lg:p-10 animate-fade-in-up"
                aria-labelledby={`${active.id}-title`}
              >
                <div className="flex items-start gap-4 mb-5 sm:mb-6">
                  <span className="flex h-12 w-12 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-md">
                    <ActiveIcon size={26} aria-hidden="true" />
                  </span>
                  <div className="min-w-0 pt-0.5">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary mb-1">
                      Selected division
                    </p>
                    <h3
                      id={`${active.id}-title`}
                      className="text-xl sm:text-2xl lg:text-3xl font-bold text-foreground dark:text-foreground-dark tracking-tight leading-tight"
                    >
                      {active.title}
                    </h3>
                  </div>
                </div>

                <div className="space-y-3 sm:space-y-4 mb-6 sm:mb-8 max-w-3xl">
                  {active.intro.map((paragraph) => (
                    <p
                      key={paragraph.slice(0, 48)}
                      className="text-sm sm:text-base text-muted-foreground dark:text-muted-foreground-dark leading-relaxed"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                <div className="rounded-2xl bg-muted/70 dark:bg-muted-dark/60 border border-border/60 dark:border-border-dark/60 p-5 sm:p-6">
                  <h4 className="text-xs sm:text-sm font-bold uppercase tracking-[0.12em] text-foreground dark:text-foreground-dark mb-4">
                    {active.scopeLabel}
                  </h4>

                  {active.scopeItems && <ScopeList items={active.scopeItems} columns />}

                  {active.scopeGroups && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
                      {active.scopeGroups.map((group) => (
                        <div key={group.title}>
                          <p className="text-sm font-semibold text-foreground dark:text-foreground-dark mb-3">
                            {group.title}
                          </p>
                          <ScopeList items={group.items} />
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={() => scrollToSection('contact')}
                    className="inline-flex items-center justify-center min-h-[44px] rounded-xl bg-primary text-primary-foreground px-5 text-sm font-semibold hover:bg-primary/90 transition-colors"
                  >
                    Enquire about this division
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToSection('booking')}
                    className="inline-flex items-center justify-center min-h-[44px] rounded-xl border border-border dark:border-border-dark bg-card dark:bg-card-dark px-5 text-sm font-semibold text-foreground dark:text-foreground-dark hover:border-primary/50 transition-colors"
                  >
                    Book a consultation
                  </button>
                </div>
              </article>
            </div>
          </div>
        </Reveal>

        {/* Stable anchors so deep-links / hash targets always exist */}
        {DIVISIONS.map((d) => (
          <div key={d.id} id={d.id} className="scroll-mt-28 h-0 overflow-hidden" aria-hidden="true" />
        ))}
      </div>
    </section>
  );
});

BusinessDivisions.displayName = 'BusinessDivisions';

export default BusinessDivisions;
