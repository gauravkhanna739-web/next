import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS, PageRoute, SERVICES, ServiceId, getWhatsAppUrl } from '../data/siteData';

interface FooterProps {
  onNavigate: (page: PageRoute, serviceId?: ServiceId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#0B1624] text-[#D7E0EB] pb-20 md:pb-0">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand & Direct contact */}
          <div className="md:col-span-5 space-y-4">
            <h2 className="font-display text-xl font-bold text-white tracking-tight">
              {BUSINESS.name}
            </h2>
            <p className="text-sm leading-relaxed text-[#A8B6C8] max-w-sm">
              Reliable multi-brand doorstep repair across Chikkamagaluru for washing machines, refrigerators, air conditioners, and microwave ovens.
            </p>
            <div className="pt-2 space-y-2">
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center gap-2 text-base font-semibold text-white hover:text-[#7AB8FF] transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#7AB8FF] shrink-0" aria-hidden="true" />
                <span>{BUSINESS.phoneDisplay}</span>
              </a>
              <div>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#7AD6B6] hover:text-[#A6EAD2] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
              <p className="flex items-start gap-2 text-sm text-[#A8B6C8]">
                <MapPin className="w-4 h-4 text-[#7AB8FF] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{BUSINESS.addressLine}</span>
              </p>
              <p className="text-xs text-[#8D9EB3]">{BUSINESS.hours}</p>
            </div>
          </div>

          {/* Pages */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-white">Pages</h3>
            <ul className="space-y-2.5 text-sm text-[#A8B6C8]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Services
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('faq')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  FAQ
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('blog')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Blog & Care Guides
                </button>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="text-sm font-semibold text-white">Repair Services</h3>
            <ul className="space-y-2.5 text-sm text-[#A8B6C8]">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate('services', service.id)}
                    className="hover:text-white transition-colors text-left cursor-pointer"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-[#8D9EB3]">
          <p>
            © {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.
          </p>
          <p>Independent multi-brand appliance repair center · Chikkamagaluru</p>
        </div>
      </div>
    </footer>
  );
}
