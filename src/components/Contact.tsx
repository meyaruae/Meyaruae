import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';
import Reveal from './Reveal';
import { getWhatsAppUrl } from '../lib/scroll';

const Contact: React.FC = () => {
  const handleEmailClick = (email: string) => {
    window.open(`mailto:${email}`, '_self');
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="section-shell bg-muted/50 dark:bg-muted-dark/40"
    >
      <div className="container">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <Reveal className="lg:col-span-5">
            <div className="h-full rounded-3xl bg-ink text-white p-7 sm:p-9 flex flex-col justify-between min-h-[280px]">
              <div>
                <div className="inline-flex items-center bg-primary text-primary-foreground px-4 py-1.5 rounded-full text-xs font-semibold mb-5">
                  Contact Us
                </div>
                <h2 id="contact-heading" className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight mb-3">
                  Get in touch
                </h2>
                <p className="text-sm sm:text-base text-white/70 leading-relaxed">
                  Ready to discuss supply, maintenance, or a service plan? Contact Meyar today — we support clients across healthcare, hospitality, and industry.
                </p>
              </div>
              <div className="mt-8 flex items-start gap-3 text-sm text-white/75">
                <MapPin size={18} className="text-primary shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-medium text-white">Visit us</p>
                  <p>Mafraq Industrial Area</p>
                  <p>Abu Dhabi, UAE</p>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4 content-stretch">
            <Reveal delay={80}>
              <div className="h-full rounded-3xl border border-border dark:border-border-dark bg-card dark:bg-card-dark p-6 sm:p-7">
                <div className="w-12 h-12 rounded-2xl bg-primary text-primary-foreground flex items-center justify-center mb-4">
                  <Phone size={22} aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold text-foreground dark:text-foreground-dark mb-1">Phone</h3>
                <p className="text-xs text-muted-foreground dark:text-muted-foreground-dark mb-4">
                  Available for service and supply inquiries
                </p>
                <div className="space-y-2">
                  <a
                    href={getWhatsAppUrl('+971545730050')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-sm sm:text-base font-medium text-foreground dark:text-foreground-dark hover:text-primary transition-colors"
                  >
                    +971-545730050
                  </a>
                  <a
                    href={getWhatsAppUrl('+971554456700')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-sm sm:text-base font-medium text-foreground dark:text-foreground-dark hover:text-primary transition-colors"
                  >
                    +971 55 445 6700
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal delay={140}>
              <div className="h-full rounded-3xl border border-border dark:border-border-dark bg-card dark:bg-card-dark p-6 sm:p-7">
                <div className="w-12 h-12 rounded-2xl bg-primary text-primary-foreground flex items-center justify-center mb-4">
                  <Mail size={22} aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold text-foreground dark:text-foreground-dark mb-1">Email</h3>
                <p className="text-xs text-muted-foreground dark:text-muted-foreground-dark mb-4">
                  We&apos;ll respond within 24 hours
                </p>
                <div className="space-y-2">
                  <button
                    type="button"
                    onClick={() => handleEmailClick('service@meyaruae.com')}
                    className="block w-full text-left text-sm sm:text-base font-medium text-foreground dark:text-foreground-dark hover:text-primary transition-colors break-all"
                  >
                    service@meyaruae.com
                  </button>
                  <button
                    type="button"
                    onClick={() => handleEmailClick('Vidyuth@meyaruae.com')}
                    className="block w-full text-left text-sm sm:text-base font-medium text-foreground dark:text-foreground-dark hover:text-primary transition-colors break-all"
                  >
                    Vidyuth@meyaruae.com
                  </button>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
