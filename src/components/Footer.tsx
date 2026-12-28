import React from 'react';
import { Phone, Mail, MapPin, Facebook, Instagram, ArrowRight, MessageCircle } from 'lucide-react';
import { getWhatsAppUrl, scrollToSection } from '../lib/scroll';

const Footer: React.FC = () => {
  const handleEmailClick = (email: string) => {
    window.open(`mailto:${email}`, '_self');
  };

  const socialLinks = [
    { icon: Facebook, href: 'https://facebook.com/meyarkitchen', label: 'Facebook' },
    { icon: Instagram, href: 'https://instagram.com/meyarkitchen', label: 'Instagram' },
  ];

  const quickLinks = [
    { label: 'Home', id: 'home' },
    { label: 'About Us', id: 'about' },
    { label: 'Divisions', id: 'divisions' },
    { label: 'Services', id: 'services' },
    { label: 'Book Now', id: 'booking' },
    { label: 'Contact', id: 'contact' },
  ];

  const divisionLinks = [
    { label: 'Human Pharmaceutical', id: 'human-pharmaceutical' },
    { label: 'Medical Equipment & Devices', id: 'medical-equipment' },
    { label: 'Veterinary Pharmaceuticals', id: 'veterinary-pharmaceuticals' },
    { label: 'Maintenance Services', id: 'maintenance-services' },
    { label: 'Mining Supplies', id: 'mining-supplies' },
  ];

  const services = [
    'Appliance Repair',
    'Plumbing Solutions',
    'Electrical & Lighting',
    'Ventilation & Hood Cleaning',
    'Cabinet & Countertop Repairs',
    'Kitchen AMC',
    'Preventative Maintenance',
    'HVAC Services',
  ];

  return (
    <footer className="bg-ink text-white">
      {/* CTA band */}
      <div className="border-b border-white/10 bg-gradient-to-br from-primary/20 via-ink to-ink">
        <div className="container py-8 sm:py-10 lg:py-12">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary mb-2">
                Ready to work with Meyar?
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-balance">
                Reliable supply and maintenance support from Abu Dhabi
              </h2>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-xl bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition-colors"
              >
                Contact Us
                <ArrowRight size={16} aria-hidden="true" />
              </button>
              <a
                href={getWhatsAppUrl('+971545730050')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-xl border border-white/25 text-white font-semibold text-sm hover:bg-white hover:text-ink transition-colors"
              >
                <MessageCircle size={16} aria-hidden="true" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="py-12 sm:py-14 lg:py-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
            {/* Brand */}
            <div className="sm:col-span-2 lg:col-span-4 min-w-0">
              <h3 className="text-2xl sm:text-3xl font-extrabold mb-3 tracking-tight text-primary">
                MEYAR
              </h3>
              <p className="text-sm text-white/65 mb-6 leading-relaxed max-w-md">
                Pharmaceuticals, medical equipment, veterinary products, maintenance services, and mining supplies — with professional kitchen support from Abu Dhabi, UAE.
              </p>

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-5 space-y-3 mb-6">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary">
                    <MapPin size={15} aria-hidden="true" />
                  </span>
                  <div className="text-sm text-white/75 leading-relaxed">
                    <span className="block font-medium text-white">Mafraq Industrial Area</span>
                    <span className="block">Abu Dhabi, UAE</span>
                  </div>
                </div>
                <a
                  href={getWhatsAppUrl('+971545730050')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 min-h-[40px] text-sm text-white/75 hover:text-primary transition-colors"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary">
                    <Phone size={15} aria-hidden="true" />
                  </span>
                  +971-545730050
                </a>
                <a
                  href={getWhatsAppUrl('+971554456700')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 min-h-[40px] text-sm text-white/75 hover:text-primary transition-colors"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary">
                    <Phone size={15} aria-hidden="true" />
                  </span>
                  +971 55 445 6700
                </a>
                <button
                  type="button"
                  onClick={() => handleEmailClick('service@meyaruae.com')}
                  className="flex items-center gap-3 min-h-[40px] w-full text-left text-sm text-white/75 hover:text-primary transition-colors"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary">
                    <Mail size={15} aria-hidden="true" />
                  </span>
                  <span className="break-all">service@meyaruae.com</span>
                </button>
              </div>

              <div className="flex gap-2.5">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-11 h-11 flex-shrink-0 rounded-xl border border-white/15 bg-white/5 flex items-center justify-center hover:bg-primary hover:border-primary hover:text-primary-foreground transition-all active:scale-95"
                    aria-label={social.label}
                  >
                    <social.icon size={18} />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick links */}
            <div className="lg:col-span-2 min-w-0">
              <h4 className="text-xs font-semibold mb-4 uppercase tracking-[0.14em] text-white/45">
                Quick Links
              </h4>
              <ul className="space-y-0.5">
                {quickLinks.map((link) => (
                  <li key={link.id}>
                    <button
                      type="button"
                      onClick={() => scrollToSection(link.id)}
                      className="group flex items-center gap-2 text-sm text-white/70 hover:text-white transition-colors py-2 text-left w-full min-h-[40px]"
                    >
                      <span
                        className="h-1 w-1 rounded-full bg-primary/0 group-hover:bg-primary transition-colors"
                        aria-hidden="true"
                      />
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Divisions */}
            <div className="lg:col-span-3 min-w-0">
              <h4 className="text-xs font-semibold mb-4 uppercase tracking-[0.14em] text-white/45">
                Divisions
              </h4>
              <ul className="space-y-0.5">
                {divisionLinks.map((division) => (
                  <li key={division.id}>
                    <button
                      type="button"
                      onClick={() => {
                        window.location.hash = division.id;
                        scrollToSection('divisions');
                      }}
                      className="group flex items-center gap-2 text-sm text-white/70 hover:text-white transition-colors py-2 text-left w-full min-h-[40px]"
                    >
                      <span
                        className="h-1 w-1 rounded-full bg-primary/0 group-hover:bg-primary transition-colors"
                        aria-hidden="true"
                      />
                      {division.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Kitchen services */}
            <div className="lg:col-span-3 min-w-0">
              <h4 className="text-xs font-semibold mb-4 uppercase tracking-[0.14em] text-white/45">
                Kitchen Services
              </h4>
              <ul className="space-y-0.5">
                {services.map((service) => (
                  <li key={service}>
                    <button
                      type="button"
                      onClick={() => scrollToSection('services')}
                      className="group flex items-center gap-2 text-sm text-white/70 hover:text-white transition-colors py-2 text-left w-full min-h-[40px]"
                    >
                      <span
                        className="h-1 w-1 rounded-full bg-primary/0 group-hover:bg-primary transition-colors"
                        aria-hidden="true"
                      />
                      {service}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container py-5 sm:py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-xs sm:text-sm text-white/45 text-center sm:text-left">
              © {new Date().getFullYear()} MEYAR. All rights reserved.
            </p>
            <p className="text-xs text-white/35 text-center sm:text-right">
              Abu Dhabi · UAE
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
