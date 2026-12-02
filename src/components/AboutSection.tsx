import { ArrowUpRight, CheckCircle2, Clock, MapPin, Phone } from 'lucide-react';
import { BRAND_INFO } from '../data/studioData';
import { StudioImage } from './StudioImage';

const STUDIO_HIGHLIGHTS = [
  {
    id: 'hub',
    icon: MapPin,
    label: 'Studio Hub',
    value: 'Suleja & Abuja',
    detail: 'Direct workshop pickup, dispatch & on-site signage mounting',
  },
  {
    id: 'reach',
    icon: CheckCircle2,
    label: 'Delivery Coverage',
    value: 'All 36 States + FCT',
    detail: 'Securely packed express courier & park waybill dispatch',
  },
  {
    id: 'hours',
    icon: Clock,
    label: 'Studio Hours',
    value: 'Mon – Sat',
    detail: '8:00 AM – 6:30 PM with WhatsApp artwork proofing',
  },
] as const;

export function AboutSection() {
  return (
    <section
      id="about-us"
      className="py-16 sm:py-24 bg-white border-b border-neutral-200 scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Studio Story & Key Facts */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <div className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-wider text-neutral-500">
                <span className="inline-flex items-center gap-1" aria-hidden="true">
                  <span className="w-2.5 h-1 rounded-xs bg-[#06B6D4]" />
                  <span className="w-2.5 h-1 rounded-xs bg-[#EC4899]" />
                  <span className="w-2.5 h-1 rounded-xs bg-[#FACC15]" />
                </span>
                <span>About Us</span>
              </div>
              <h2 className="mt-2 font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-[#111111] text-balance">
                In-House Print, Packaging &amp; 3D Signage Studio Built Around Craft
              </h2>
              <p className="mt-4 text-base text-neutral-600 leading-relaxed">
                {BRAND_INFO.name} is a full-service commercial printing, custom packaging, and 3D
                LED signage fabrication studio operating from Suleja and Abuja. From small-business
                brand launches to corporate interiors and milestone celebrations, we handle design
                proofing, finishing, and installation directly in-house.
              </p>
              <p className="mt-3 text-sm sm:text-base text-neutral-600 leading-relaxed">
                Every order starts with a digital artwork proof before press or laser cutting,
                ensuring accurate CMYK colors, heavy-stock materials, and durable hardware built
                for everyday commercial use across Nigeria.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              {STUDIO_HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.id}
                    className="rounded-xl border border-neutral-200 bg-[#F7F8FA] p-4"
                  >
                    <div className="flex items-center gap-2 text-xs font-medium text-neutral-500">
                      <Icon className="w-3.5 h-3.5 text-[#111111] shrink-0" aria-hidden="true" />
                      <span>{item.label}</span>
                    </div>
                    <p className="mt-1.5 font-display font-bold text-sm text-[#111111]">
                      {item.value}
                    </p>
                    <p className="mt-1 text-xs text-neutral-600 leading-snug">{item.detail}</p>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href={BRAND_INFO.whatsappBaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#FACC15] hover:bg-[#EAB308] text-[#111111] text-sm font-bold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#111111]"
              >
                <span>Book Now</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={`tel:+${BRAND_INFO.whatsappDigits}`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#111111] hover:text-[#DC2626] whitespace-nowrap shrink-0 tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] rounded-sm"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>{BRAND_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Right Column: Authentic Workshop & Installation Visuals */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-neutral-200 bg-[#FAFAFA] overflow-hidden flex flex-col">
              <div className="aspect-[4/4.3] bg-neutral-100 overflow-hidden">
                <StudioImage
                  src="/portfolio/IMG-20261201-WA0048_d41b7c9e.jpg"
                  alt="J Graphics installation technician beside a completed halo-lit 3D feature wall sign"
                  fallbackTitle="3D LED Installation Crew"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4 border-t border-neutral-200 bg-white">
                <p className="text-xs font-medium text-neutral-500">On-Site Fabrication</p>
                <p className="mt-0.5 font-display font-bold text-sm text-[#111111]">
                  3D Acrylic &amp; LED Installation Team
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-neutral-200 bg-[#FAFAFA] overflow-hidden flex flex-col">
              <div className="aspect-[4/4.3] bg-neutral-100 overflow-hidden">
                <StudioImage
                  src="/portfolio/IMG-20261201-WA0038_3de2ba9a.jpg"
                  alt="Stacks of personalized hardcover notebooks next to a commercial heat-press machine in the J Graphics studio"
                  fallbackTitle="In-House Press & Finishing"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4 border-t border-neutral-200 bg-white">
                <p className="text-xs font-medium text-neutral-500">Workshop Production</p>
                <p className="mt-0.5 font-display font-bold text-sm text-[#111111]">
                  Print, Packaging &amp; Heat-Press Bench
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
