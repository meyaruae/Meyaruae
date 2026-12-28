import React from 'react';
import { Target, Heart, Compass, MapPin, Shield, Network, ArrowUpRight } from 'lucide-react';
import Reveal from './Reveal';
import { scrollToSection } from '../lib/scroll';

const AboutUs: React.FC = () => {
  const missionPoints = [
    'We deliver rapid, expert kitchen maintenance solutions to ensure your business stays operational and efficient.',
    'We strive to be your trusted partner through transparent pricing and unmatched technical service excellence.',
    'Our goal is providing proactive service that extends equipment life while maintaining the highest safety standards.',
  ];

  const facts = [
    { icon: MapPin, title: 'Abu Dhabi', detail: 'Headquartered in the UAE' },
    { icon: Network, title: 'Five divisions', detail: 'Healthcare to industry' },
    { icon: Shield, title: 'Compliance-led', detail: 'Quality-minded sourcing' },
  ];

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-hidden bg-background dark:bg-background-dark"
    >
      <div
        className="pointer-events-none absolute -left-32 top-24 h-72 w-72 rounded-full bg-primary/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-40 h-80 w-80 rounded-full bg-primary/5 blur-3xl"
        aria-hidden="true"
      />

      <div className="container relative z-10 py-14 sm:py-16 lg:py-20 xl:py-24">
        {/* Editorial header */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 mb-10 sm:mb-14 lg:mb-16">
          <Reveal className="lg:col-span-5">
            <div className="section-eyebrow">About Us</div>
            <h2
              id="about-heading"
              className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-foreground dark:text-foreground-dark leading-[1.1] tracking-tight text-balance"
            >
              At Meyar, we keep critical operations running.
            </h2>
            <p className="mt-4 text-base sm:text-lg text-muted-foreground dark:text-muted-foreground-dark leading-relaxed">
              From commercial kitchens to healthcare and industry supply chains.
            </p>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-7 lg:pt-10">
            <div className="space-y-4 text-sm sm:text-base text-muted-foreground dark:text-muted-foreground-dark leading-relaxed border-l-2 border-primary/40 pl-5 sm:pl-6">
              <p>
                When equipment fails or supply is delayed, your business pauses. That is why we focus on fast, professional maintenance and dependable sourcing that keeps operations performing at their peak.
              </p>
              <p>
                Beyond commercial kitchens, Meyar serves clients through dedicated divisions in human pharmaceuticals, medical equipment, veterinary products, industrial maintenance, and mining supplies — connecting you with quality sourcing and dependable support.
              </p>
            </div>
          </Reveal>
        </div>

        {/* Media + facts bento */}
        <div className="grid lg:grid-cols-12 gap-4 sm:gap-5 mb-4 sm:mb-5">
          <Reveal variant="left" className="lg:col-span-8">
            <div className="relative h-full min-h-[280px] sm:min-h-[340px] lg:min-h-[420px] overflow-hidden rounded-[1.75rem] ring-1 ring-border/50 dark:ring-border-dark/50 shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?ixlib=rb-4.0.3&auto=format&fit=crop&w=1400&q=80"
                alt="MEYAR professional operations and technical support"
                width={1400}
                height={900}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/35 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7 lg:p-8">
                <div className="inline-flex items-center gap-2 text-primary text-xs font-semibold uppercase tracking-[0.16em] mb-2">
                  <Compass size={14} aria-hidden="true" />
                  Who we are
                </div>
                <p className="max-w-2xl text-sm sm:text-base lg:text-lg text-white/90 leading-relaxed">
                  Meyar is a specialized team of certified technicians and service experts committed to commercial kitchen upkeep, alongside a sourcing network that supports healthcare and industrial partners across the UAE. From restaurants and hotels to clinics, distributors, and industrial facilities, we deliver solutions tailored to real operational needs.
                </p>
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-4 flex flex-col gap-4 sm:gap-5">
            {facts.map((fact, i) => (
              <Reveal key={fact.title} delay={80 + i * 70} className="flex-1">
                <div className="h-full rounded-[1.5rem] border border-border dark:border-border-dark bg-card dark:bg-card-dark p-5 sm:p-6 flex flex-col justify-center transition-colors hover:border-primary/40">
                  <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/12 text-primary">
                    <fact.icon size={18} aria-hidden="true" />
                  </span>
                  <p className="text-base sm:text-lg font-bold text-foreground dark:text-foreground-dark tracking-tight">
                    {fact.title}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground dark:text-muted-foreground-dark">
                    {fact.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Vision + Values + Mission composition */}
        <div className="grid lg:grid-cols-12 gap-4 sm:gap-5">
          <Reveal delay={60} className="lg:col-span-4">
            <article className="group relative h-full overflow-hidden rounded-[1.75rem] bg-primary text-primary-foreground p-6 sm:p-8">
              <div
                className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-white/15 blur-2xl transition-transform group-hover:scale-110"
                aria-hidden="true"
              />
              <div className="relative">
                <span className="mb-5 flex h-11 w-11 items-center justify-center rounded-2xl bg-white/20">
                  <Target size={20} aria-hidden="true" />
                </span>
                <h3 className="text-xl sm:text-2xl font-bold tracking-tight mb-3">Our Vision</h3>
                <p className="text-sm sm:text-base leading-relaxed text-primary-foreground/90">
                  To be a trusted authority in maintenance and professional supply — recognized for reliability, technical excellence, and service standards that reduce downtime and strengthen client operations.
                </p>
              </div>
            </article>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-8">
            <article className="h-full rounded-[1.75rem] border border-border dark:border-border-dark bg-card dark:bg-card-dark p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/12 text-primary">
                  <Heart size={20} aria-hidden="true" />
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-foreground dark:text-foreground-dark tracking-tight">
                  Our values
                </h3>
              </div>
              <p className="text-sm sm:text-base lg:text-lg text-muted-foreground dark:text-muted-foreground-dark leading-relaxed max-w-2xl">
                Integrity, technical excellence, and rapid, accountable service — so your operations stay safe, compliant, and productive.
              </p>
              <button
                type="button"
                onClick={() => scrollToSection('divisions')}
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:gap-2.5 transition-all"
              >
                Explore our divisions
                <ArrowUpRight size={16} aria-hidden="true" />
              </button>
            </article>
          </Reveal>

          <Reveal delay={160} className="lg:col-span-12">
            <article className="rounded-[1.75rem] bg-ink text-white overflow-hidden">
              <div className="grid lg:grid-cols-12">
                <div className="lg:col-span-4 p-6 sm:p-8 lg:p-10 border-b lg:border-b-0 lg:border-r border-white/10 flex flex-col justify-center">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary mb-3">
                    Our Mission
                  </p>
                  <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-balance">
                    How we deliver for every client
                  </h3>
                </div>

                <ol className="lg:col-span-8 grid sm:grid-cols-3 list-none divide-y sm:divide-y-0 sm:divide-x divide-white/10">
                  {missionPoints.map((point, i) => (
                    <li key={i} className="relative p-6 sm:p-7 lg:p-8">
                      <span className="block text-4xl sm:text-5xl font-extrabold text-primary/40 leading-none mb-4 tabular-nums">
                        0{i + 1}
                      </span>
                      <p className="text-sm text-white/75 leading-relaxed">{point}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
