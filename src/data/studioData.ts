export type PortfolioCategory =
  | 'All Work'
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
  | 'tag';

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
  category: Exclude<PortfolioCategory, 'All Work'>;
  serviceCategory: string;
  image: string;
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
  phoneDisplay: '+234 812 256 5418',
  whatsappDigits: '2348122565418',
  whatsappBaseUrl: 'https://wa.me/2348122565418',
  tagline: 'High Quality Printing, Packaging & 3D Signage — Bring Your Ideas to Life!',
  hours: 'Mon – Sat: 8:00 AM – 6:30 PM',
  location: 'Suleja, Niger State & Abuja — Nationwide Delivery Across Nigeria',
} as const;

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'All Work',
  '3D & LED Signage',
  'Packaging & Bags',
  'Souvenirs & Gifts',
  'Print & Photo Frames',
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
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'kingzcut-led-sign',
    title: '3D Acrylic & LED Wall Sign',
    subtitle: 'Kingzcut Fashion — Interior Reception Plaque',
    category: '3D & LED Signage',
    serviceCategory: '3D Signage & LED Wall Signs',
    image: '/assets/aistudio/Screenshot_20261130-005430_WhatsApp_94072d9c.png',
    alt: 'Technician installing a glowing gold backlit circular 3D acrylic LED wall sign for Kingzcut Fashion on a marble reception wall',
    specs: 'Laser-cut mirror gold acrylic · Warm halo LEDs · Chrome standoff mounts',
  },
  {
    id: 'nguru-plaza-signage',
    title: 'Outdoor 3D Shopfront Signage',
    subtitle: 'Nguru Nice Plaza — IBB Market, Suleja',
    category: '3D & LED Signage',
    serviceCategory: '3D Signage & LED Wall Signs',
    image: '/assets/aistudio/Screenshot_20261130-005450_WhatsApp_55e24402.png',
    alt: 'Large fabricated white and black 3D channel letter plaza signs for Nguru Nice Plaza laid out prior to installation',
    specs: 'Heavy-gauge ACP backing · Raised 3D channel lettering · Weatherproof finish',
  },
  {
    id: 'malish-fashion-3d',
    title: 'Illuminated 3D Channel Letter Fascia',
    subtitle: 'Malish Fashion House — Custom Crown Emblem',
    category: '3D & LED Signage',
    serviceCategory: '3D Signage & LED Wall Signs',
    image: '/assets/aistudio/Screenshot_20261130-005442_WhatsApp_6dab7bc9.png',
    alt: 'Black and gold 3D channel letter shopfront signboard for Malish Fashion House featuring a circular crown emblem',
    specs: 'Gloss black composite · Amber-gold 3D acrylic faces · Integrated WhatsApp details',
  },
  {
    id: 'grand-pavilion-pylon',
    title: 'Freestanding 3D Pylon & Event Totem',
    subtitle: 'Grand Pavilion Event Centre — Suleja',
    category: '3D & LED Signage',
    serviceCategory: '3D Signage & LED Wall Signs',
    image: '/assets/aistudio/Screenshot_20261129-194815_WhatsApp_dacd56cb.png',
    alt: 'Tall purple and white freestanding 3D directional pylon signboard for Grand Pavilion Event Centre',
    specs: 'Structural steel core · Dimensional top crest · Multi-panel directory layout',
  },
  {
    id: 'hushpearl-pouches',
    title: 'Custom Skincare Zip-Lock Pouches',
    subtitle: 'HushPearl Essential Secrets — Abuja',
    category: 'Packaging & Bags',
    serviceCategory: 'Product Packaging & Pouches',
    image: '/assets/aistudio/Screenshot_20261130-005602_WhatsApp_388b9bc4.png',
    alt: 'Rows of custom printed yellow, lilac, and white zip-lock skincare pouches for HushPearl Essential Secrets',
    specs: 'Resealable barrier pouches · Sharp single-ink & full-color branding · Multiple SKUs',
  },
  {
    id: 'teemah-luxury-bags',
    title: 'Luxury Boutique Carrier Bags',
    subtitle: 'Teemah Luxury Hair’s — Gloss Laminated',
    category: 'Packaging & Bags',
    serviceCategory: 'Luxury Paper & Gift Bags',
    image: '/assets/aistudio/Screenshot_20261130-005539_WhatsApp_707f24cb.png',
    alt: 'Purple full-color laminated luxury boutique carrier bags with black braided rope handles for Teemah Luxury Hairs',
    specs: '300gsm art card · High-gloss lamination · Reinforced braided rope handles',
  },
  {
    id: 'marian-emmanuel-bags',
    title: 'Wedding Souvenir Gift Bags',
    subtitle: 'Marian & Emmanuel — Custom Photo Print',
    category: 'Souvenirs & Gifts',
    serviceCategory: 'Luxury Paper & Gift Bags',
    image: '/assets/aistudio/Screenshot_20261130-005459_WhatsApp_db7e0df9.png',
    alt: 'Custom printed wedding souvenir paper gift bag featuring couple portrait and Together Forever typography',
    specs: 'Full-bleed CMYK print · Custom side photo strip · Twisted cord handles',
  },
  {
    id: 'moses-faith-jotters',
    title: 'Wedding Souvenir Spiral Jotters',
    subtitle: 'Moses & Faith — Celebration of Love',
    category: 'Souvenirs & Gifts',
    serviceCategory: 'Wedding & Event Programs',
    image: '/assets/aistudio/Screenshot_20261130-005529_WhatsApp_2c5561ed.png',
    alt: 'Custom purple and gold wedding souvenir spiral-bound jotter and celebration booklet for Moses and Faith',
    specs: 'Double-loop wire-O binding · Matte/gloss laminated covers · 80 ruled inner sheets',
  },
  {
    id: 'haseenarh-gift-set',
    title: 'Branded Insulated Tumbler & Gift Box',
    subtitle: 'Haseenarh — Personalized Keepsake Set',
    category: 'Souvenirs & Gifts',
    serviceCategory: 'Custom Tumblers, Mugs & Gifts',
    image: '/assets/aistudio/Screenshot_20261130-005511_WhatsApp_4211a001.png',
    alt: 'Personalized pink insulated tumbler, photo ceramic mug, branded sleep mask, and hot-pink gift box for Haseenarh',
    specs: 'UV/Vinyl tumbler branding · Sublimation ceramic mug · Custom rigid gift box',
  },
  {
    id: 'frameless-photo-board',
    title: 'Frameless Mounted Photo Portrait',
    subtitle: 'High-Definition Laminated Wall Art',
    category: 'Print & Photo Frames',
    serviceCategory: 'Frameless Photo Boards',
    image: '/assets/aistudio/Screenshot_20261130-005420_WhatsApp_9ee38071.png',
    alt: 'Hand holding a vibrant glossy frameless mounted photo portrait board with circular inset details',
    specs: 'Archival pigment print · Moisture-sealed gloss lamination · Solid MDF mount',
  },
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

