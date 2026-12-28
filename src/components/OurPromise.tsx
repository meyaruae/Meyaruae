import React from 'react';
import { UserCheck, Clock, DollarSign, Phone, Heart } from 'lucide-react';
import Reveal from './Reveal';

const promises = [
  { icon: UserCheck, title: 'Experienced Technicians', description: 'Skilled professionals who know commercial systems inside out' },
  { icon: Clock, title: 'Fast & Reliable Service', description: 'We value your time and respond quickly when it matters' },
  { icon: DollarSign, title: 'Transparent Pricing', description: 'Clear commercial terms with quality that fits your budget' },
  { icon: Phone, title: 'Responsive Availability', description: "Emergencies don't wait — and neither do we" },
  { icon: Heart, title: 'Satisfaction Focused', description: "We stay accountable until the job is done right" },
];

const OurPromise: React.FC = () => {
  return (
    <section
      id="promise"
      aria-labelledby="promise-heading"
      className="section-shell bg-background dark:bg-background-dark"
    >
      <div className="container">
        <Reveal>
          <header className="text-center mb-10 sm:mb-12">
            <div className="section-eyebrow">Our Promise</div>
            <h2 id="promise-heading" className="section-title">
              Excellence in every engagement
            </h2>
            <p className="section-lead">
              We are committed to delivering dependable service and professional support across every division.
            </p>
          </header>
        </Reveal>

        {/* Continuous horizontal timeline-style strip */}
        <div className="relative">
          <div
            className="hidden md:block absolute top-8 left-[10%] right-[10%] h-px bg-border dark:bg-border-dark"
            aria-hidden="true"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 sm:gap-4">
            {promises.map((promise, index) => (
              <Reveal key={promise.title} delay={index * 70}>
                <div className="relative text-center px-2">
                  <div className="mx-auto mb-4 w-16 h-16 rounded-full border-2 border-primary bg-card dark:bg-card-dark flex items-center justify-center shadow-md relative z-10">
                    <promise.icon size={24} className="text-primary" aria-hidden="true" />
                  </div>
                  <h3 className="text-base sm:text-lg font-semibold text-foreground dark:text-foreground-dark mb-2 tracking-tight">
                    {promise.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground dark:text-muted-foreground-dark leading-relaxed">
                    {promise.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurPromise;
