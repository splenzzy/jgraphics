import {
  ArrowRight,
  BookOpen,
  Coffee,
  CreditCard,
  Flag,
  Image as ImageIcon,
  Lightbulb,
  Package,
  ShoppingBag,
  Tag,
} from 'lucide-react';
import { SERVICES, ServiceIconKey, ServiceItem } from '../data/studioData';

interface ServicesSectionProps {
  selectedService: string;
  onSelectService: (service: ServiceItem) => void;
}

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
};

const ACCENT_STRIPE_MAP: Record<ServiceItem['accentColor'], string> = {
  gold: 'bg-amber-500',
  cyan: 'bg-[#06B6D4]',
  magenta: 'bg-[#EC4899]',
  yellow: 'bg-[#FACC15]',
  red: 'bg-[#DC2626]',
};

export function ServicesSection({ selectedService, onSelectService }: ServicesSectionProps) {
  return (
    <section id="services" className="py-16 sm:py-24 bg-white border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
            What We Do
          </p>
          <h2 className="mt-2 font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-[#111111] text-balance">
            Commercial Print, Packaging &amp; 3D Fabrication Under One Roof
          </h2>
          <p className="mt-3 text-base text-neutral-600 leading-relaxed">
            Select any service below to pre-load it directly into our instant WhatsApp quote
            builder.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service) => {
            const Icon = ICON_MAP[service.icon];
            const isSelected = selectedService === service.title;

            return (
              <article
                key={service.id}
                className={`group relative rounded-xl border bg-white p-6 flex flex-col justify-between transition-colors ${
                  isSelected
                    ? 'border-[#111111] ring-1 ring-[#111111] bg-[#FAFAFA]'
                    : 'border-neutral-200 hover:border-neutral-400'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <div className="w-11 h-11 rounded-lg bg-[#111111] text-white flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div className="flex items-center gap-2">
                      <span
                        className={`w-6 h-1 rounded-full ${ACCENT_STRIPE_MAP[service.accentColor]}`}
                        aria-hidden="true"
                      />
                      <span className="text-xs font-semibold tabular-nums text-neutral-400">
                        {service.number}
                      </span>
                    </div>
                  </div>

                  <h3 className="font-display font-bold text-lg text-[#111111] leading-snug">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm text-neutral-600 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-neutral-100 flex items-center justify-between gap-3">
                  <span className="text-xs text-neutral-500 truncate">{service.quantityHint}</span>
                  <button
                    type="button"
                    onClick={() => onSelectService(service)}
                    aria-label={`Select and quote ${service.title}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111111] hover:text-[#DC2626] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] rounded-sm"
                  >
                    <span>Select &amp; Quote</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
