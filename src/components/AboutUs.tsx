import React from 'react';
import {
  Target,
  Compass,
  HeartHandshake,
  Globe2,
  BadgeCheck,
  Network,
  Users,
  Shield,
  PackageSearch,
  ArrowUpRight,
} from 'lucide-react';
import Reveal from './Reveal';
import { scrollToSection } from '../lib/scroll';

const whyChooseUs = [
  { icon: Globe2, label: 'Reliable Global Sourcing' },
  { icon: BadgeCheck, label: 'Quality-Focused Supply Solutions' },
  { icon: Network, label: 'Diverse Industry Expertise' },
  { icon: HeartHandshake, label: 'Professional Business Partnerships' },
  { icon: Users, label: 'Client-Centered Approach' },
  { icon: Shield, label: 'Commitment to Regulatory Compliance' },
  { icon: PackageSearch, label: 'Efficient Procurement Solutions' },
];

const AboutUs: React.FC = () => {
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
        {/* Intro */}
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

          <Reveal delay={100} className="lg:col-span-7 lg:pt-8">
            <div className="space-y-4 text-sm sm:text-base text-muted-foreground dark:text-muted-foreground-dark leading-relaxed border-l-2 border-primary/40 pl-5 sm:pl-6">
              <p>
                We are a diversified trading and supply company committed to delivering reliable sourcing, procurement, and supply solutions across pharmaceutical, medical, veterinary, maintenance, mining, and industrial sectors.
              </p>
              <p>
                Our business is built on establishing trusted partnerships, understanding client requirements, and connecting businesses with dependable manufacturers and suppliers worldwide.
              </p>
              <p>
                With a focus on quality, professionalism, and long-term relationships, we strive to support our clients through efficient supply chain solutions and a commitment to excellence.
              </p>
            </div>
          </Reveal>
        </div>

        {/* Mission + Vision */}
        <div className="grid md:grid-cols-2 gap-4 sm:gap-5 mb-4 sm:mb-5">
          <Reveal delay={60}>
            <article className="h-full rounded-[1.75rem] bg-ink text-white p-6 sm:p-8">
              <span className="mb-5 flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                <Compass size={20} aria-hidden="true" />
              </span>
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight mb-3">Our Mission</h3>
              <p className="text-sm sm:text-base leading-relaxed text-white/75">
                To provide reliable, quality-driven sourcing and supply solutions that meet the evolving needs of our clients across diverse industries.
              </p>
            </article>
          </Reveal>

          <Reveal delay={120}>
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
                  To become a trusted international trading partner recognized for reliability, integrity, quality, and excellence across our business sectors.
                </p>
              </div>
            </article>
          </Reveal>
        </div>

        {/* Why Choose Us */}
        <Reveal delay={80}>
          <div className="rounded-[1.75rem] border border-border dark:border-border-dark bg-card dark:bg-card-dark p-6 sm:p-8 lg:p-10 mb-4 sm:mb-5">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-6 sm:mb-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary mb-2">
                  Why Choose Us?
                </p>
                <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-foreground dark:text-foreground-dark tracking-tight">
                  What sets Meyar apart
                </h3>
              </div>
              <button
                type="button"
                onClick={() => scrollToSection('divisions')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:gap-2.5 transition-all self-start sm:self-auto"
              >
                Explore our divisions
                <ArrowUpRight size={16} aria-hidden="true" />
              </button>
            </div>

            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
              {whyChooseUs.map((item) => (
                <li
                  key={item.label}
                  className="flex items-start gap-3 rounded-2xl border border-border/80 dark:border-border-dark/80 bg-background/60 dark:bg-background-dark/40 p-4 sm:p-5"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/12 text-primary">
                    <item.icon size={18} aria-hidden="true" />
                  </span>
                  <span className="text-sm font-semibold text-foreground dark:text-foreground-dark leading-snug pt-2">
                    {item.label}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        {/* Commitment */}
        <Reveal delay={120}>
          <article className="rounded-[1.75rem] border border-border dark:border-border-dark bg-gradient-to-br from-primary/10 via-transparent to-transparent p-6 sm:p-8 lg:p-10">
            <div className="flex flex-col md:flex-row md:items-start gap-5 md:gap-8">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                <HeartHandshake size={22} aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-foreground dark:text-foreground-dark tracking-tight mb-3">
                  Our Commitment
                </h3>
                <p className="text-sm sm:text-base lg:text-lg text-muted-foreground dark:text-muted-foreground-dark leading-relaxed max-w-3xl">
                  We are committed to building lasting business relationships through transparency, reliability, professional service, and a continuous focus on delivering value to our clients.
                </p>
              </div>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
};

export default AboutUs;
