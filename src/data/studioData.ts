import {
  PORTFOLIO_ITEMS as RAW_PORTFOLIO_ITEMS,
  PRODUCTION_VIDEOS as RAW_PRODUCTION_VIDEOS,
} from './portfolioData.js';

export type PortfolioCategory =
  | 'All Work'
  | '3D & LED Signage'
  | 'Packaging & Bags'
  | 'Souvenirs & Gifts'
  | 'Print & Photo Frames'
  | 'Production Videos';

export type PortfolioServiceCategory =
  | '3D & LED Signage'
  | 'Packaging & Bags'
  | 'Souvenirs & Gifts'
  | 'Print & Photo Frames';

export type ServiceIconKey =
  | 'lightbulb'
  | 'package'
  | 'shopping-bag'
  | 'coffee'
  | 'book-open'
  | 'image'
  | 'credit-card'
  | 'flag'
  | 'tag'
  | 'printer';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  icon: ServiceIconKey;
  portfolioCategory: PortfolioCategory;
  quantityHint: string;
  accentColor: 'gold' | 'cyan' | 'magenta' | 'yellow' | 'red';
}

export interface PortfolioItem {
  id: string;
  title: string;
  subtitle: string;
  category: PortfolioServiceCategory | 'Production Videos';
  serviceCategory: string;
  mediaType?: 'image' | 'video';
  image?: string;
  video?: string;
  poster?: string;
  alt: string;
  specs: string;
}

export interface WhyChoosePillar {
  id: string;
  number: string;
  title: string;
  description: string;
  metric: string;
  accent: 'yellow' | 'cyan' | 'magenta' | 'gold';
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export const BRAND_INFO = {
  name: 'J Graphics',
  logoPath: '/assets/aistudio/1796261775379_2_0663a357.png',
  phoneDisplay: '+234 812 256 5418',
  whatsappDigits: '2348122565418',
  whatsappBaseUrl: 'https://wa.me/2348122565418',
  tagline: 'High Quality Printing, Packaging & 3D Signage — Bring Your Ideas to Life!',
  hours: 'Mon – Sat: 8:00 AM – 6:30 PM',
  location: 'Suleja, Niger State & Abuja — Nationwide Delivery Across Nigeria',
} as const;

export const PORTFOLIO_SERVICE_CATEGORIES: PortfolioServiceCategory[] = [
  '3D & LED Signage',
  'Packaging & Bags',
  'Souvenirs & Gifts',
  'Print & Photo Frames',
];

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'All Work',
  ...PORTFOLIO_SERVICE_CATEGORIES,
  'Production Videos',
];

export const SERVICES: ServiceItem[] = [
  {
    id: '3d-signage',
    number: '01',
    title: '3D Signage & LED Wall Signs',
    description:
      'Custom 3D channel-letter shopfront signs, backlit gold acrylic plaques, pylon totems, and illuminated business logos.',
    icon: 'lightbulb',
    portfolioCategory: '3D & LED Signage',
    quantityHint: 'e.g., 1 custom 6ft storefront sign',
    accentColor: 'gold',
  },
  {
    id: 'product-packaging',
    number: '02',
    title: 'Product Packaging & Pouches',
    description:
      'Branded stand-up zip-lock pouches, skincare & cosmetic packaging, and custom printed product boxes built for retail shelves.',
    icon: 'package',
    portfolioCategory: 'Packaging & Bags',
    quantityHint: 'e.g., 500 branded zip-lock pouches',
    accentColor: 'cyan',
  },
  {
    id: 'luxury-bags',
    number: '03',
    title: 'Luxury Paper & Gift Bags',
    description:
      'Full-color gloss and matte laminated carrier bags with rope handles for fashion brands, hair studios, boutiques, and weddings.',
    icon: 'shopping-bag',
    portfolioCategory: 'Packaging & Bags',
    quantityHint: 'e.g., 100 laminated carrier bags',
    accentColor: 'magenta',
  },
  {
    id: 'tumblers-gifts',
    number: '04',
    title: 'Custom Tumblers, Mugs & Gifts',
    description:
      'Personalized insulated flasks, magic mugs, branded sleep masks, and luxury corporate or birthday keepsake gift sets.',
    icon: 'coffee',
    portfolioCategory: 'Souvenirs & Gifts',
    quantityHint: 'e.g., 25 personalized gift box sets',
    accentColor: 'red',
  },
  {
    id: 'wedding-programs',
    number: '05',
    title: 'Wedding & Event Programs',
    description:
      'Custom spiral-bound souvenir jotters, glossy event brochures, invitation cards, and commemorative celebration booklets.',
    icon: 'book-open',
    portfolioCategory: 'Souvenirs & Gifts',
    quantityHint: 'e.g., 200 spiral souvenir jotters',
    accentColor: 'magenta',
  },
  {
    id: 'photo-boards',
    number: '06',
    title: 'Frameless Photo Boards',
    description:
      'High-resolution laminated portrait boards and custom mounted wall art prints with crisp color fidelity and durable backing.',
    icon: 'image',
    portfolioCategory: 'Print & Photo Frames',
    quantityHint: 'e.g., 3 frameless 16x20 photo boards',
    accentColor: 'yellow',
  },
  {
    id: 'visiting-cards',
    number: '07',
    title: 'Visiting Cards & Letterheads',
    description:
      'Matte, glossy, and textured business cards, carbonized receipt books, invoices, and official company stationery.',
    icon: 'credit-card',
    portfolioCategory: 'Print & Photo Frames',
    quantityHint: 'e.g., 500 matte business cards',
    accentColor: 'cyan',
  },
  {
    id: 'posters-banners',
    number: '08',
    title: 'Posters, Flyers & Banners',
    description:
      'High-impact promotional flyers, retractable roll-up banner stands, SAV stickers, and weather-resistant large-format flex banners.',
    icon: 'flag',
    portfolioCategory: 'Print & Photo Frames',
    quantityHint: 'e.g., 1,000 A5 flyers + 2 roll-up banners',
    accentColor: 'red',
  },
  {
    id: 'stickers-labels',
    number: '09',
    title: 'Custom Stickers & Labels',
    description:
      'Die-cut waterproof product labels, transparent bottle decals, vinyl stickers, and heat-transfer branded apparel prints.',
    icon: 'tag',
    portfolioCategory: 'Packaging & Bags',
    quantityHint: 'e.g., 1,000 waterproof bottle labels',
    accentColor: 'yellow',
  },
  {
    id: 'bulk-print-runs',
    number: '10',
    title: 'Custom Studio Production & Bulk Print Runs',
    description:
      'High-volume screen printing, branded corporate T-shirts, custom event lanyards, Pantone color proofing, and wide-format press runs.',
    icon: 'printer',
    portfolioCategory: 'Print & Photo Frames',
    quantityHint: 'e.g., 100 branded tees & event lanyards',
    accentColor: 'cyan',
  },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = RAW_PORTFOLIO_ITEMS as PortfolioItem[];
export const PRODUCTION_VIDEOS: PortfolioItem[] = [
  ...(RAW_PRODUCTION_VIDEOS as PortfolioItem[]),
  ...PORTFOLIO_ITEMS.filter(
    (item) => item.mediaType === 'video' || Boolean(item.video?.endsWith('.mp4'))
  ),
];

export const WHY_CHOOSE_PILLARS: WhyChoosePillar[] = [
  {
    id: 'fast-delivery',
    number: '01',
    title: 'Fast Delivery',
    description:
      'Disciplined production scheduling for urgent events, product launches, and storefront openings — delivered across Nigeria.',
    metric: '24–72 hr print turnaround',
    accent: 'yellow',
  },
  {
    id: 'premium-quality',
    number: '02',
    title: 'Premium Quality',
    description:
      'Calibrated CMYK color accuracy, heavy-weight art cards, waterproof laminates, and precision laser-cut 3D acrylic fabrication.',
    metric: 'True-to-proof CMYK finish',
    accent: 'cyan',
  },
  {
    id: 'affordable-prices',
    number: '03',
    title: 'Affordable Prices',
    description:
      'Direct studio pricing with zero middleman markups, transparent bulk discounts for wholesale packaging, and flexible quantities.',
    metric: 'Direct factory rates',
    accent: 'magenta',
  },
  {
    id: 'customer-satisfaction',
    number: '04',
    title: 'Customer Satisfaction',
    description:
      'Digital artwork proofing before production starts and dedicated WhatsApp updates from layout approval through installation.',
    metric: '100% proofed before print',
    accent: 'gold',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'turnaround-time',
    question: 'What is your typical turnaround time?',
    answer:
      'Standard commercial prints such as flyers, business cards, stickers, and frameless photo boards are completed within 24 to 72 hours after artwork approval. Custom luxury paper bags, branded skincare pouches, and wedding souvenirs typically take 3 to 5 business days, while custom 3D acrylic and LED signage fabrication takes 5 to 10 business days depending on dimensions.',
    category: 'Production & Timelines',
  },
  {
    id: 'nationwide-delivery',
    question: 'Do you provide delivery in all states?',
    answer:
      'Yes, we deliver across all 36 states in Nigeria and the FCT. Orders within Abuja and Suleja qualify for direct studio dispatch or on-site installation, while orders to Lagos, Port Harcourt, Kano, Kaduna, Enugu, Ibadan, and other states are securely packaged and dispatched via trusted express courier and park waybill services.',
    category: 'Delivery & Logistics',
  },
  {
    id: 'design-files',
    question: 'How do I send my design files?',
    answer:
      'You can send print-ready files (PDF, AI, CDR, EPS, or high-resolution 300 DPI PNG/PSD) directly to our WhatsApp studio line (+234 812 256 5418) as a document so quality is preserved. If you do not have a print-ready design yet, share your logo, text, and brand colors and our design team will prepare a layout proof before printing.',
    category: 'Artwork & Prep',
  },
  {
    id: 'minimum-order',
    question: 'What is your minimum order quantity for packaging and souvenirs?',
    answer:
      'We keep minimum quantities practical for growing brands and events: custom luxury carrier bags and spiral wedding jotters start from 50 pieces, custom printed skincare zip-lock pouches start from 100 pieces, and 3D LED wall signs or frameless photo portraits can be ordered as single custom units.',
    category: 'Orders & Pricing',
  },
  {
    id: 'signage-installation',
    question: 'Do you handle 3D signage measurement and installation?',
    answer:
      'Yes. For indoor illuminated reception plaques, shopfront channel letters, and outdoor pylon totems, our fabrication crew manages site measurements, wall mounting, standoff fittings, and LED power wiring across Abuja, Niger State, and scheduled nationwide commercial projects.',
    category: '3D Signage',
  },
  {
    id: 'proofing-payment',
    question: 'How do artwork proofing and payments work?',
    answer:
      'Once we confirm your quote on WhatsApp, our designers share a digital proof showing dimensions, colors, and text placement for your approval. Production begins as soon as the proof is approved and your production deposit is confirmed, with photos or video shared before dispatch.',
    category: 'Orders & Pricing',
  },
];

