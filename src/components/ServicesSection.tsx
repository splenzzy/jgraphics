import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Coffee,
  CreditCard,
  Expand,
  Film,
  Flag,
  Image as ImageIcon,
  Lightbulb,
  Package,
  Printer,
  ShoppingBag,
  Tag,
  X,
} from 'lucide-react';
import {
  BRAND_INFO,
  PORTFOLIO_ITEMS,
  PRODUCTION_VIDEOS,
  PortfolioItem,
  SERVICES,
  ServiceIconKey,
  ServiceItem,
} from '../data/studioData';
import {
  buildServiceWhatsAppUrl,
  getWorksForProductionLine,
  isVideoItem,
} from '../utils/whatsapp';
import { StudioImage } from './StudioImage';

const ICON_MAP: Record<ServiceIconKey, typeof Lightbulb> = {
  lightbulb: Lightbulb,
  package: Package,
  'shopping-bag': ShoppingBag,
  coffee: Coffee,
  'book-open': BookOpen,
  image: ImageIcon,
  'credit-card': CreditCard,
  flag: Flag,
  tag: Tag,
  printer: Printer,
};

const ACCENT_STRIPE_MAP: Record<ServiceItem['accentColor'], string> = {
  gold: 'bg-amber-500',
  cyan: 'bg-[#06B6D4]',
  magenta: 'bg-[#EC4899]',
  yellow: 'bg-[#FACC15]',
  red: 'bg-[#DC2626]',
};

type ProductionLineFilter = 'All Production Lines' | string;

export function ServicesSection() {
  const [activeFilter, setActiveFilter] = useState<ProductionLineFilter>('All Production Lines');
  const [inspectedItem, setInspectedItem] = useState<PortfolioItem | null>(null);
  const trackRefs = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    if (!inspectedItem) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setInspectedItem(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [inspectedItem]);

  const scrollTrack = (trackKey: string, direction: 'left' | 'right') => {
    const track = trackRefs.current[trackKey];
    if (!track) return;
    const step = Math.max(266, Math.round(track.clientWidth * 0.7));
    const offset = direction === 'left' ? -step : step;
    track.scrollBy({ left: offset, behavior: 'smooth' });
  };

  const serviceLinesWithWorks = SERVICES.map((service) => ({
    service,
    works: getWorksForProductionLine(PORTFOLIO_ITEMS, service.title, SERVICES),
  }));

  const showVideosBlock =
    activeFilter === 'All Production Lines' || activeFilter === 'Production Videos';

  const visibleServiceLines =
    activeFilter === 'All Production Lines'
      ? serviceLinesWithWorks
      : activeFilter === 'Production Videos'
        ? []
        : serviceLinesWithWorks.filter(({ service }) => service.title === activeFilter);

  const visibleWorksCount =
    visibleServiceLines.reduce((sum, entry) => sum + entry.works.length, 0) +
    (showVideosBlock ? PRODUCTION_VIDEOS.length : 0);

  const filterTabs: string[] = [
    'All Production Lines',
    ...SERVICES.map((service) => service.title),
    'Production Videos',
  ];

  const renderWorkCard = (item: PortfolioItem) => {
    const isVideo = isVideoItem(item);
    const videoSrc = item.video || item.image || '';
    const orderUrl = buildServiceWhatsAppUrl(
      BRAND_INFO.whatsappDigits,
      item.serviceCategory,
      item.title
    );

    return (
      <article
        key={item.id}
        data-testid="portfolio-work-card"
        className="group w-[252px] sm:w-[270px] h-full shrink-0 snap-start rounded-xl border border-neutral-200 bg-white overflow-hidden flex flex-col justify-between transition-colors hover:border-neutral-400"
      >
        <div className="relative h-[204px] w-full shrink-0 bg-neutral-100 overflow-hidden">
          {isVideo ? (
            <video
              src={videoSrc}
              poster={item.poster}
              controls
              playsInline
              preload="metadata"
              aria-label={item.alt}
              className="w-full h-full object-cover bg-black"
            />
          ) : (
            <StudioImage
              src={item.image || ''}
              alt={item.alt || `${item.title} — ${item.subtitle} by J Graphics`}
              fallbackTitle={item.title}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
          )}
          <button
            type="button"
            onClick={() => setInspectedItem(item)}
            aria-label={`Inspect ${item.title}`}
            className="absolute top-2.5 right-2.5 w-9 h-9 rounded-lg bg-[#111111]/80 hover:bg-[#111111] text-white flex items-center justify-center opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity cursor-pointer focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]"
          >
            <Expand className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 min-h-0 flex flex-col justify-between">
          <div className="px-3.5 pt-2.5 pb-1.5 overflow-hidden">
            <p className="text-[11px] font-medium text-neutral-500 truncate">
              {item.serviceCategory}
            </p>
            <h4 className="mt-0.5 font-display font-bold text-sm text-[#111111] leading-snug line-clamp-2">
              {item.title}
            </h4>
            <p className="mt-0.5 text-xs text-neutral-600 leading-snug line-clamp-1">
              {item.subtitle}
            </p>
            <p className="mt-1 text-[11px] text-neutral-500 leading-snug line-clamp-2">
              {item.specs}
            </p>
          </div>

          <div className="px-3.5 py-2 border-t border-neutral-100 flex items-center justify-between gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setInspectedItem(item)}
              className="py-0.5 text-xs font-semibold text-neutral-700 hover:text-[#111111] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] rounded-sm"
            >
              View Details
            </button>
            <a
              href={orderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 py-0.5 text-xs font-semibold text-[#111111] hover:text-[#DC2626] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] rounded-sm"
            >
              <span>Book Similar</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </article>
    );
  };

  return (
    <section
      id="services"
      className="py-16 sm:py-24 bg-[#F7F8FA] border-b border-neutral-200 scroll-mt-16"
    >
      <span id="portfolio" className="sr-only scroll-mt-20" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
              Production Lines &amp; Recent Work
            </p>
            <h2 className="mt-2 font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-[#111111] text-balance">
              Commercial Print, Packaging &amp; 3D Fabrication Under One Roof
            </h2>
            <p className="mt-3 text-base text-neutral-600 leading-relaxed">
              Every service production line below pairs directly with delivered client works. Swipe
              or scroll horizontally inside any production line to inspect finishes and book on
              WhatsApp.
            </p>
          </div>

          <p className="text-sm font-medium text-neutral-600 tabular-nums whitespace-nowrap shrink-0">
            Showing {visibleWorksCount} {visibleWorksCount === 1 ? 'project' : 'projects'}
          </p>
        </div>

        {/* Production Line Filter Tabs */}
        <div
          role="tablist"
          aria-label="Production lines"
          className="flex sm:flex-wrap items-center gap-2 mb-8 sm:mb-10 overflow-x-auto sm:overflow-visible pb-2 sm:pb-0 -mx-4 px-4 sm:mx-0 sm:px-0"
        >
          {filterTabs.map((tab) => {
            const isActive = activeFilter === tab;
            return (
              <button
                key={tab}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveFilter(tab)}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] ${
                  isActive
                    ? 'bg-[#111111] text-white'
                    : 'bg-white text-neutral-700 border border-neutral-200 hover:border-neutral-400 hover:text-[#111111]'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Unified Production Lines + Compact Horizontal Work Feeds */}
        <div className="space-y-6" data-testid="production-lines-feed">
          {visibleServiceLines.map(({ service, works }) => {
            const Icon = ICON_MAP[service.icon];
            const serviceOrderUrl = buildServiceWhatsAppUrl(
              BRAND_INFO.whatsappDigits,
              service.title
            );
            const hasMultipleWorks = works.length > 1;

            return (
              <div
                key={service.id}
                id={`line-${service.id}`}
                data-testid={`production-line-${service.id}`}
                className="rounded-2xl border border-neutral-200 bg-white overflow-hidden"
              >
                {/* Production Line Header */}
                <div className="bg-white border-b border-neutral-200 px-4 sm:px-6 py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3.5">
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-lg bg-[#111111] text-white flex items-center justify-center shrink-0 mt-0.5">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2.5">
                        <span className="text-xs font-bold tabular-nums text-neutral-400">
                          {service.number}
                        </span>
                        <span
                          className={`w-6 h-1 rounded-full ${ACCENT_STRIPE_MAP[service.accentColor]}`}
                          aria-hidden="true"
                        />
                        <span className="text-xs text-neutral-500">{service.quantityHint}</span>
                      </div>
                      <div className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-0.5">
                        <h3 className="font-display font-extrabold text-base sm:text-xl text-[#111111] leading-snug">
                          {service.title}
                        </h3>
                        {hasMultipleWorks && (
                          <span className="inline-flex items-center gap-1 text-xs font-medium text-neutral-500 select-none whitespace-nowrap">
                            <span>Swipe</span>
                            <ArrowRight
                              className="w-3.5 h-3.5 text-neutral-500 animate-swipe-nudge"
                              aria-hidden="true"
                            />
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 text-xs sm:text-sm text-neutral-600 max-w-2xl leading-relaxed line-clamp-2">
                        {service.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                    <span className="text-xs font-semibold tabular-nums text-neutral-600 whitespace-nowrap">
                      {works.length} {works.length === 1 ? 'work' : 'works'}
                    </span>

                    <a
                      href={serviceOrderUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Book ${service.title} on WhatsApp`}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#FACC15] hover:bg-[#EAB308] text-[#111111] text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#111111]"
                    >
                      <span>Book Now</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                {/* Horizontal Scrolling Works Strip with Floating Chevrons & Right Fade */}
                <div className="relative bg-[#FAFAFA]">
                  {hasMultipleWorks && (
                    <>
                      <button
                        type="button"
                        onClick={() => scrollTrack(service.id, 'left')}
                        aria-label={`Scroll ${service.title} left`}
                        className="absolute left-1.5 sm:left-2 top-[114px] -translate-y-1/2 z-20 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/90 hover:bg-[#111111] text-[#111111] hover:text-white border border-neutral-200 shadow-md flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
                      >
                        <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => scrollTrack(service.id, 'right')}
                        aria-label={`Scroll ${service.title} right`}
                        className="absolute right-1.5 sm:right-2 top-[114px] -translate-y-1/2 z-20 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/90 hover:bg-[#111111] text-[#111111] hover:text-white border border-neutral-200 shadow-md flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
                      >
                        <ChevronRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 right-0 w-7 sm:w-10 bg-gradient-to-l from-[#FAFAFA]/65 via-[#FAFAFA]/20 to-transparent z-10"
                      />
                    </>
                  )}

                  <div
                    ref={(el) => {
                      trackRefs.current[service.id] = el;
                    }}
                    data-testid="production-line-track"
                    className={
                      works.length > 0
                        ? 'h-[400px] px-4 sm:px-6 py-3 flex items-stretch gap-3.5 sm:gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'
                        : 'px-4 sm:px-6 py-5'
                    }
                  >
                    {works.length > 0 ? (
                      works.map((item) => renderWorkCard(item))
                    ) : (
                      <article className="w-full rounded-xl border border-neutral-200 bg-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                          <p className="text-xs font-medium text-neutral-500">{service.title}</p>
                          <h4 className="mt-1 font-display font-bold text-base sm:text-lg text-[#111111]">
                            On-Demand {service.title} Production
                          </h4>
                          <p className="mt-1 text-xs sm:text-sm text-neutral-600 max-w-xl">
                            {service.description} Request recent print samples, paper weights, and
                            turnaround pricing directly on WhatsApp.
                          </p>
                        </div>
                        <a
                          href={serviceOrderUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg border border-[#111111]/20 hover:border-[#111111] hover:bg-[#111111] hover:text-white text-[#111111] text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors"
                        >
                          <span>Request Samples &amp; Book</span>
                          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                        </a>
                      </article>
                    )}
                  </div>
                </div>
              </div>
            );
          })}

          {/* Dedicated Production Videos Strip */}
          {showVideosBlock && (
            <div
              data-testid="production-line-videos"
              className="rounded-2xl border border-neutral-200 bg-white overflow-hidden"
            >
              <div className="bg-white border-b border-neutral-200 px-4 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-[#111111] text-[#FACC15] flex items-center justify-center shrink-0 mt-0.5">
                    <Film className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5">
                      <h3 className="font-display font-extrabold text-base sm:text-xl text-[#111111] leading-snug">
                        Production Videos
                      </h3>
                      {PRODUCTION_VIDEOS.length > 1 && (
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-neutral-500 select-none whitespace-nowrap">
                          <span>Swipe</span>
                          <ArrowRight
                            className="w-3.5 h-3.5 text-neutral-500 animate-swipe-nudge"
                            aria-hidden="true"
                          />
                        </span>
                      )}
                    </div>
                    <p className="text-xs sm:text-sm text-neutral-600 mt-0.5">
                      Behind-the-scenes fabrication reels, LED illumination tests, and finishing
                      clips from our studio
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <span className="text-xs font-semibold tabular-nums text-neutral-600 whitespace-nowrap">
                    {PRODUCTION_VIDEOS.length}{' '}
                    {PRODUCTION_VIDEOS.length === 1 ? 'clip' : 'clips'}
                  </span>
                </div>
              </div>

              <div className="relative bg-[#FAFAFA]">
                {PRODUCTION_VIDEOS.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => scrollTrack('production-videos', 'left')}
                      aria-label="Scroll Production Videos left"
                      className="absolute left-1.5 sm:left-2 top-[114px] -translate-y-1/2 z-20 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/90 hover:bg-[#111111] text-[#111111] hover:text-white border border-neutral-200 shadow-md flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
                    >
                      <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollTrack('production-videos', 'right')}
                      aria-label="Scroll Production Videos right"
                      className="absolute right-1.5 sm:right-2 top-[114px] -translate-y-1/2 z-20 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/90 hover:bg-[#111111] text-[#111111] hover:text-white border border-neutral-200 shadow-md flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
                    >
                      <ChevronRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 right-0 w-7 sm:w-10 bg-gradient-to-l from-[#FAFAFA]/65 via-[#FAFAFA]/20 to-transparent z-10"
                    />
                  </>
                )}

                <div
                  ref={(el) => {
                    trackRefs.current['production-videos'] = el;
                  }}
                  data-testid="production-line-track"
                  className={
                    PRODUCTION_VIDEOS.length > 0
                      ? 'h-[400px] px-4 sm:px-6 py-3 flex items-stretch gap-3.5 sm:gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'
                      : 'px-4 sm:px-6 py-5'
                  }
                >
                  {PRODUCTION_VIDEOS.length === 0 ? (
                    <article className="w-full rounded-xl border border-neutral-200 bg-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <p className="text-xs font-medium text-neutral-500">Production Videos</p>
                        <h4 className="mt-1 font-display font-bold text-base sm:text-lg text-[#111111]">
                          Workshop &amp; LED Installation Clips
                        </h4>
                        <p className="mt-1 text-xs sm:text-sm text-neutral-600 max-w-xl">
                          No MP4 clips are in this batch yet. Any MP4 production videos you upload
                          will appear here automatically in a horizontal reel, or request studio clips
                          on WhatsApp.
                        </p>
                      </div>
                      <a
                        href={BRAND_INFO.whatsappBaseUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-lg bg-[#FACC15] hover:bg-[#EAB308] text-[#111111] text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 transition-colors"
                      >
                        <span>Request Studio Clips</span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </a>
                    </article>
                  ) : (
                    PRODUCTION_VIDEOS.map((item) => renderWorkCard(item))
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      {inspectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="portfolio-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs"
          onClick={() => setInspectedItem(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-3xl w-full overflow-hidden border border-neutral-200 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-neutral-200">
              <div>
                <p className="text-xs font-medium text-neutral-500">
                  {inspectedItem.serviceCategory}
                </p>
                <h3
                  id="portfolio-modal-title"
                  className="font-display font-bold text-lg text-[#111111]"
                >
                  {inspectedItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setInspectedItem(null)}
                aria-label="Close project preview"
                className="w-10 h-10 rounded-lg border border-neutral-200 hover:bg-neutral-100 text-[#111111] flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-neutral-950 flex items-center justify-center max-h-[60vh] overflow-hidden">
              {isVideoItem(inspectedItem) ? (
                <video
                  src={inspectedItem.video || inspectedItem.image || ''}
                  poster={inspectedItem.poster}
                  controls
                  playsInline
                  preload="metadata"
                  className="w-full max-h-[60vh] object-contain"
                />
              ) : (
                <StudioImage
                  src={inspectedItem.image || ''}
                  alt={inspectedItem.alt || `${inspectedItem.title} — ${inspectedItem.subtitle} by J Graphics`}
                  fallbackTitle={inspectedItem.title}
                  className="w-full max-h-[60vh] object-contain"
                />
              )}
            </div>

            <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-[#111111]">{inspectedItem.subtitle}</p>
                <p className="text-xs text-neutral-600 mt-1">{inspectedItem.specs}</p>
              </div>
              <a
                href={buildServiceWhatsAppUrl(
                  BRAND_INFO.whatsappDigits,
                  inspectedItem.serviceCategory,
                  inspectedItem.title
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#FACC15] hover:bg-[#EAB308] text-[#111111] text-sm font-bold whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
              >
                <span>Book Similar on WhatsApp</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
