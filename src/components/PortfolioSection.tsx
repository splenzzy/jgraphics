import { useState, useEffect } from 'react';
import { ArrowUpRight, Expand, X } from 'lucide-react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_ITEMS,
  PortfolioCategory,
  PortfolioItem,
} from '../data/studioData';
import { filterPortfolioItems } from '../utils/whatsapp';
import { StudioImage } from './StudioImage';

interface PortfolioSectionProps {
  onRequestSimilar: (serviceCategory: string) => void;
}

export function PortfolioSection({ onRequestSimilar }: PortfolioSectionProps) {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('All Work');
  const [inspectedItem, setInspectedItem] = useState<PortfolioItem | null>(null);

  const visibleItems = filterPortfolioItems(PORTFOLIO_ITEMS, activeCategory);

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

  return (
    <section id="portfolio" className="py-16 sm:py-24 bg-[#F7F8FA] border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
              Our Recent Work
            </p>
            <h2 className="mt-2 font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-[#111111] text-balance">
              Delivered Projects Across Signage, Packaging &amp; Events
            </h2>
            <p className="mt-3 text-base text-neutral-600 leading-relaxed">
              Every photo below showcases real production work fabricated and finished at J
              Graphics.
            </p>
          </div>

          <p className="text-sm font-medium text-neutral-600 tabular-nums whitespace-nowrap shrink-0">
            Showing {visibleItems.length} {visibleItems.length === 1 ? 'project' : 'projects'}
          </p>
        </div>

        {/* Filter Tabs */}
        <div
          role="tablist"
          aria-label="Portfolio categories"
          className="flex flex-wrap items-center gap-2 mb-10"
        >
          {PORTFOLIO_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2.5 rounded-lg text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] ${
                  isActive
                    ? 'bg-[#111111] text-white'
                    : 'bg-white text-neutral-700 border border-neutral-200 hover:border-neutral-400 hover:text-[#111111]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Portfolio Grid */}
        <div
          data-testid="portfolio-grid"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {visibleItems.map((item, index) => {
            const isMarqueeSlot =
              activeCategory === 'All Work' && (index === 0 || index === visibleItems.length - 1);

            return (
              <article
                key={item.id}
                className={`group rounded-xl border border-neutral-200 bg-white overflow-hidden flex flex-col justify-between transition-colors hover:border-neutral-400 ${
                  isMarqueeSlot ? 'lg:col-span-2' : ''
                }`}
              >
                <div>
                  <div className="relative h-60 sm:h-64 bg-neutral-100 overflow-hidden">
                    <StudioImage
                      src={item.image}
                      alt={item.alt}
                      fallbackTitle={item.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <button
                      type="button"
                      onClick={() => setInspectedItem(item)}
                      aria-label={`Inspect ${item.title}`}
                      className="absolute top-3 right-3 w-10 h-10 rounded-lg bg-[#111111]/80 hover:bg-[#111111] text-white flex items-center justify-center opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity cursor-pointer focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]"
                    >
                      <Expand className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="p-5">
                    <p className="text-xs font-medium text-neutral-500">
                      {item.category}
                    </p>
                    <h3 className="mt-1 font-display font-bold text-lg text-[#111111] leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm text-neutral-600">{item.subtitle}</p>
                    <p className="mt-3 text-xs text-neutral-500 leading-relaxed">{item.specs}</p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-3 border-t border-neutral-100 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setInspectedItem(item)}
                    className="text-xs font-semibold text-neutral-700 hover:text-[#111111] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] rounded-sm"
                  >
                    View Details
                  </button>
                  <button
                    type="button"
                    onClick={() => onRequestSimilar(item.serviceCategory)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#111111] hover:text-[#DC2626] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] rounded-sm"
                  >
                    <span>Order Similar</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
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
                <p className="text-xs font-medium text-neutral-500">{inspectedItem.category}</p>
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
              <StudioImage
                src={inspectedItem.image}
                alt={inspectedItem.alt}
                fallbackTitle={inspectedItem.title}
                className="w-full max-h-[60vh] object-contain"
              />
            </div>

            <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-[#111111]">{inspectedItem.subtitle}</p>
                <p className="text-xs text-neutral-600 mt-1">{inspectedItem.specs}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  const category = inspectedItem.serviceCategory;
                  setInspectedItem(null);
                  onRequestSimilar(category);
                }}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#FACC15] hover:bg-[#EAB308] text-[#111111] text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
              >
                <span>Quote Similar Project</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
