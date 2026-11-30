import { Award, BadgeDollarSign, Clock, ThumbsUp } from 'lucide-react';
import { WHY_CHOOSE_PILLARS, WhyChoosePillar } from '../data/studioData';

const PILLAR_ICONS: Record<WhyChoosePillar['id'], typeof Clock> = {
  'fast-delivery': Clock,
  'premium-quality': Award,
  'affordable-prices': BadgeDollarSign,
  'customer-satisfaction': ThumbsUp,
};

const ACCENT_TEXT: Record<WhyChoosePillar['accent'], string> = {
  yellow: 'text-[#FACC15]',
  cyan: 'text-[#06B6D4]',
  magenta: 'text-[#EC4899]',
  gold: 'text-amber-400',
};

export function WhyChooseSection() {
  return (
    <section id="why-us" className="py-16 sm:py-24 bg-[#111111] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <div className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-wider text-neutral-400">
            <span className="inline-flex items-center gap-1" aria-hidden="true">
              <span className="w-2.5 h-1 rounded-xs bg-[#06B6D4]" />
              <span className="w-2.5 h-1 rounded-xs bg-[#EC4899]" />
              <span className="w-2.5 h-1 rounded-xs bg-[#FACC15]" />
            </span>
            <span>Why Choose J Graphics</span>
          </div>
          <h2 className="mt-2 font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-white text-balance">
            Built for Nigerian Brands That Value Crisp Execution
          </h2>
          <p className="mt-3 text-base text-neutral-300 leading-relaxed">
            Whether you need 1 illuminated plaza sign or 5,000 skincare pouches, every order goes
            through strict color proofing and finishing checks.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_CHOOSE_PILLARS.map((pillar) => {
            const Icon = PILLAR_ICONS[pillar.id];
            return (
              <div
                key={pillar.id}
                className="rounded-xl border border-white/15 bg-white/[0.04] p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <div
                      className={`w-11 h-11 rounded-lg bg-white/10 flex items-center justify-center ${ACCENT_TEXT[pillar.accent]}`}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="text-xs font-semibold tabular-nums text-neutral-500">
                      {pillar.number}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-lg text-white">{pillar.title}</h3>
                  <p className="mt-2 text-sm text-neutral-300 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                <p
                  className={`mt-5 pt-4 border-t border-white/10 text-xs font-semibold tracking-wide ${ACCENT_TEXT[pillar.accent]}`}
                >
                  {pillar.metric}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
