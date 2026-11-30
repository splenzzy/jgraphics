import { useState } from 'react';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { BRAND_INFO, FAQ_ITEMS } from '../data/studioData';

interface FaqSectionProps {
  onAskQuestion: () => void;
}

export function FaqSection({ onAskQuestion }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  const handleToggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="py-16 sm:py-24 bg-[#F7F8FA] border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Header & Quick Help */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                Frequently Asked Questions
              </p>
              <h2 className="mt-2 font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-[#111111] text-balance">
                Clear Answers Before You Print
              </h2>
              <p className="mt-3 text-base text-neutral-600 leading-relaxed">
                Everything you need to know about production timelines, sending artwork files,
                minimum quantities, and nationwide delivery across Nigeria.
              </p>
            </div>

            <div className="rounded-xl border border-neutral-200 bg-white p-5 space-y-3">
              <p className="text-sm font-display font-bold text-[#111111]">
                Have custom sizing or an urgent deadline?
              </p>
              <p className="text-xs text-neutral-600 leading-relaxed">
                Send your project specs through our quote builder or message our desk directly on{' '}
                <span className="font-semibold text-[#111111] tabular-nums">
                  {BRAND_INFO.phoneDisplay}
                </span>
                .
              </p>
              <div className="pt-1 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onAskQuestion}
                  className="inline-flex items-center justify-center px-4 py-2.5 rounded-lg bg-[#FACC15] hover:bg-[#EAB308] text-[#111111] text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
                >
                  Start a Quote
                </button>
                <a
                  href={BRAND_INFO.whatsappBaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#111111] hover:text-[#DC2626] whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Ask on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Accordion List */}
          <div className="lg:col-span-7 space-y-3" data-testid="faq-accordion">
            {FAQ_ITEMS.map((item, index) => {
              const isOpen = openId === item.id;
              const panelId = `faq-panel-${item.id}`;
              const triggerId = `faq-trigger-${item.id}`;

              return (
                <div
                  key={item.id}
                  className={`rounded-xl border bg-white transition-colors ${
                    isOpen ? 'border-[#111111]' : 'border-neutral-200 hover:border-neutral-300'
                  }`}
                >
                  <h3>
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => handleToggle(item.id)}
                      className="w-full px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] rounded-xl"
                    >
                      <div className="space-y-1">
                        <span className="block text-xs font-medium text-neutral-500">
                          {String(index + 1).padStart(2, '0')} &middot; {item.category}
                        </span>
                        <span className="block font-display font-bold text-base sm:text-lg text-[#111111] leading-snug">
                          {item.question}
                        </span>
                      </div>

                      <span
                        className={`w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 transition-colors ${
                          isOpen
                            ? 'bg-[#111111] border-[#111111] text-[#FACC15]'
                            : 'bg-[#FAFAFA] border-neutral-200 text-[#111111]'
                        }`}
                        aria-hidden="true"
                      >
                        <ChevronDown
                          className={`w-4 h-4 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : 'rotate-0'
                          }`}
                        />
                      </span>
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    hidden={!isOpen}
                    className="px-5 sm:px-6 pb-5 pt-0"
                  >
                    <p className="pt-3 border-t border-neutral-100 text-sm sm:text-base text-neutral-700 leading-relaxed">
                      {item.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
