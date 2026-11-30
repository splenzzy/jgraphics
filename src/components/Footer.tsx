import { Clock, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BRAND_INFO } from '../data/studioData';

export function Footer() {
  return (
    <footer className="bg-[#111111] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <div className="inline-flex items-center gap-2.5 text-xl font-display font-extrabold tracking-tight text-white">
              <span>{BRAND_INFO.name}</span>
              <span className="inline-flex items-center gap-1" aria-hidden="true">
                <span className="w-2 h-2 rounded-full bg-[#06B6D4]" />
                <span className="w-2 h-2 rounded-full bg-[#EC4899]" />
                <span className="w-2 h-2 rounded-full bg-[#FACC15]" />
                <span className="w-2 h-2 rounded-full bg-white" />
              </span>
            </div>
            <p className="text-sm text-neutral-300 leading-relaxed max-w-sm">
              {BRAND_INFO.tagline}
            </p>
            <div className="flex items-start gap-2.5 text-xs text-neutral-400">
              <MapPin className="w-4 h-4 text-[#FACC15] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{BRAND_INFO.location}</span>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="font-display font-bold text-sm text-white">Quick Links</h3>
            <ul className="space-y-2 text-sm text-neutral-300">
              <li>
                <a href="#services" className="hover:text-[#FACC15] transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#portfolio" className="hover:text-[#FACC15] transition-colors">
                  Recent Work
                </a>
              </li>
              <li>
                <a href="#why-us" className="hover:text-[#FACC15] transition-colors">
                  Why Choose Us
                </a>
              </li>
              <li>
                <a href="#quote" className="hover:text-[#FACC15] transition-colors">
                  WhatsApp Quote Builder
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Business Hours */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="font-display font-bold text-sm text-white">Contact &amp; Hours</h3>
            <div className="space-y-2.5 text-sm text-neutral-300">
              <a
                href={`tel:+${BRAND_INFO.whatsappDigits}`}
                className="flex items-center gap-2.5 hover:text-[#FACC15] transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#FACC15] shrink-0" aria-hidden="true" />
                <span>{BRAND_INFO.phoneDisplay}</span>
              </a>
              <a
                href={BRAND_INFO.whatsappBaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-[#FACC15] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#FACC15] shrink-0" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
              <div className="flex items-center gap-2.5 text-neutral-400">
                <Clock className="w-4 h-4 text-neutral-500 shrink-0" aria-hidden="true" />
                <span>{BRAND_INFO.hours}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-400">
          <p>&copy; 2026 J Graphics. All rights reserved.</p>
          <p>Commercial Printing &middot; Custom Packaging &middot; 3D Signage</p>
        </div>
      </div>
    </footer>
  );
}
