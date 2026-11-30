import { ArrowRight, ShieldCheck } from 'lucide-react';
import { StudioImage } from './StudioImage';

interface HeroSectionProps {
  onRequestQuote: () => void;
}

export function HeroSection({ onRequestQuote }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative bg-[#F7F8FA] border-b border-neutral-200 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Copy & Conversion Anchor */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-3 text-xs sm:text-sm font-semibold tracking-wide text-neutral-700">
              <span className="inline-flex items-center gap-1" aria-hidden="true">
                <span className="w-3 h-1.5 rounded-xs bg-[#06B6D4]" />
                <span className="w-3 h-1.5 rounded-xs bg-[#EC4899]" />
                <span className="w-3 h-1.5 rounded-xs bg-[#FACC15]" />
                <span className="w-3 h-1.5 rounded-xs bg-[#DC2626]" />
              </span>
              <span>Print &bull; Packaging &bull; 3D Signage</span>
            </div>

            <h1 className="font-display font-extrabold text-[#111111] tracking-tight leading-[1.08] text-[clamp(2.25rem,4.3vw,3.75rem)] text-balance max-w-2xl">
              Bring Your Brand to Life with J Graphics
            </h1>

            <p className="text-base sm:text-lg text-neutral-700 leading-relaxed max-w-xl">
              High Quality Printing, Packaging &amp; 3D Signage &mdash; Bring Your Ideas to Life!
              From illuminated 3D shopfront signs and custom skincare pouches to luxury boutique
              carrier bags and event souvenirs, we fabricate every detail for Nigerian businesses
              and celebrations.
            </p>

            <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-2">
              <button
                type="button"
                onClick={onRequestQuote}
                className="inline-flex items-center justify-center gap-2 px-5 sm:px-7 py-3 sm:py-3.5 rounded-lg bg-[#FACC15] hover:bg-[#EAB308] text-[#111111] text-sm sm:text-base font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#111111]"
              >
                <span>Request a Quote</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href="#services"
                className="inline-flex items-center justify-center px-5 sm:px-6 py-3 sm:py-3.5 rounded-lg border border-[#111111]/25 bg-white hover:border-[#111111] hover:bg-[#111111] hover:text-white text-[#111111] text-sm sm:text-base font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#111111]"
              >
                Explore Services
              </a>
            </div>

            <div className="pt-4 border-t border-neutral-200/90 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-neutral-600">
              <span>Commercial CMYK Print</span>
              <span className="hidden sm:inline" aria-hidden="true">&middot;</span>
              <span>Backlit 3D Acrylic Signage</span>
              <span className="hidden sm:inline" aria-hidden="true">&middot;</span>
              <span>Nationwide Nigeria Delivery</span>
            </div>
          </div>

          {/* Right Multi-Card Visual Showcase using real J Graphics client photos */}
          <div className="lg:col-span-6 relative sm:pt-5">
            {/* Satisfaction Guarantee Stamp positioned cleanly at top-right without obscuring bottom captions */}
            <div className="mb-4 sm:mb-0 sm:absolute sm:top-0 sm:right-4 z-10 bg-[#111111] text-white rounded-xl px-4 py-2.5 border border-neutral-800 shadow-lg inline-flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#FACC15] text-[#111111] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-bold leading-tight text-white">
                  100% Satisfaction Guaranteed
                </p>
                <p className="text-[11px] text-neutral-300 mt-0.5">
                  Proofed artwork &amp; durable finish
                </p>
              </div>
            </div>

            <div className="grid grid-cols-12 gap-4 items-stretch">
              {/* Dominant Main Visual: Illuminated 3D LED Wall Sign */}
              <div className="col-span-12 sm:col-span-7 relative rounded-xl overflow-hidden border border-neutral-200 bg-[#111111] aspect-[4/5] sm:aspect-auto sm:min-h-[420px]">
                <StudioImage
                  src="/assets/aistudio/Screenshot_20261130-005430_WhatsApp_94072d9c.png"
                  alt="Kingzcut Fashion gold backlit 3D acrylic LED wall sign installed by J Graphics"
                  fallbackTitle="3D Acrylic & LED Wall Sign"
                  loading="eager"
                  fetchPriority="high"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent pointer-events-none" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <p className="text-xs font-medium text-[#FACC15]">3D &amp; LED Signage</p>
                  <p className="text-sm sm:text-base font-display font-bold leading-snug mt-0.5">
                    Gold Backlit Acrylic Wall Signs
                  </p>
                </div>
              </div>

              {/* Stacked Secondary Cards: Luxury Carrier Bags & Custom Pouches */}
              <div className="col-span-12 sm:col-span-5 grid grid-cols-2 sm:grid-cols-1 gap-4">
                <div className="relative rounded-xl overflow-hidden border border-neutral-200 bg-neutral-100 aspect-[4/3] sm:aspect-auto sm:h-[202px]">
                  <StudioImage
                    src="/assets/aistudio/Screenshot_20261130-005539_WhatsApp_707f24cb.png"
                    alt="Full-color laminated luxury boutique carrier bags printed for Teemah Luxury Hair's"
                    fallbackTitle="Luxury Boutique Carrier Bags"
                    loading="eager"
                    fetchPriority="high"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <p className="text-xs font-medium text-neutral-200">Boutique Packaging</p>
                    <p className="text-sm font-display font-bold leading-tight">
                      Luxury Carrier Bags
                    </p>
                  </div>
                </div>

                <div className="relative rounded-xl overflow-hidden border border-neutral-200 bg-neutral-100 aspect-[4/3] sm:aspect-auto sm:h-[202px]">
                  <StudioImage
                    src="/assets/aistudio/Screenshot_20261130-005602_WhatsApp_388b9bc4.png"
                    alt="Custom printed skincare stand-up zip-lock pouches for HushPearl Essential Secrets"
                    fallbackTitle="Custom Skincare Zip-Lock Pouches"
                    loading="eager"
                    fetchPriority="high"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <p className="text-xs font-medium text-neutral-200">Retail Packaging</p>
                    <p className="text-sm font-display font-bold leading-tight">
                      Branded Zip Pouches
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
