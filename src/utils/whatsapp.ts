import { PortfolioCategory, PortfolioItem, ServiceItem } from '../data/studioData';

export function buildWhatsAppUrl(phoneDigits: string, message?: string): string {
  const cleanDigits = phoneDigits.replace(/\D/g, '');
  if (!message || !message.trim()) {
    return `https://wa.me/${cleanDigits}`;
  }
  return `https://wa.me/${cleanDigits}?text=${encodeURIComponent(message)}`;
}

export function buildServiceWhatsAppUrl(
  phoneDigits: string,
  serviceName: string,
  projectTitle?: string
): string {
  const cleanService = serviceName.trim();
  const message = projectTitle
    ? `Hello J Graphics, I would like to book ${cleanService} similar to "${projectTitle.trim()}". Please share pricing and turnaround details.`
    : `Hello J Graphics, I would like to book ${cleanService}. Please share pricing and turnaround details.`;
  return buildWhatsAppUrl(phoneDigits, message);
}

export function filterPortfolioItems(
  items: PortfolioItem[],
  category: PortfolioCategory
): PortfolioItem[] {
  if (category === 'All Work') {
    return items;
  }
  return items.filter((item) => item.category === category);
}

export function isVideoItem(item: PortfolioItem): boolean {
  return item.mediaType === 'video' || Boolean(item.video?.toLowerCase().endsWith('.mp4'));
}

/**
 * Automatically maps a portfolio work item to its matching production line title.
 * Uses explicit `serviceCategory` first, then inspects category/title/specs keywords.
 */
export function detectProductionLineTitle(
  item: PortfolioItem,
  services: ServiceItem[]
): string {
  const exactMatch = services.find(
    (service) => service.title.toLowerCase() === item.serviceCategory.trim().toLowerCase()
  );
  if (exactMatch) {
    return exactMatch.title;
  }

  const text = `${item.serviceCategory} ${item.title} ${item.subtitle} ${item.specs}`.toLowerCase();

  if (/3d|led|signage|signboard|pylon|fascia|lightbox|channel letter/.test(text)) {
    return '3D Signage & LED Wall Signs';
  }
  if (/visiting card|business card|calling card|letterhead|stationery|envelope|receipt|invoice/.test(text)) {
    return 'Visiting Cards & Letterheads';
  }
  if (/pouch|zip-lock|ziplock|sachet|packaging box|kraft.*box|gusset|stand-up|stand up|barrier|folding carton/.test(text)) {
    return 'Product Packaging & Pouches';
  }
  if (/bag|carrier bag|gift bag|tote/.test(text)) {
    return 'Luxury Paper & Gift Bags';
  }
  if (/jotter|program|brochure|invitation|notebook|booklet|spiral/.test(text)) {
    return 'Wedding & Event Programs';
  }
  if (/tumbler|flask|mug|pillow|hamper|gift box|bouquet|award|plaque|cap|jersey/.test(text)) {
    return 'Custom Tumblers, Mugs & Gifts';
  }
  if (/frameless|photo board|portrait|mdf|acrylic plaque|display board/.test(text)) {
    return 'Frameless Photo Boards';
  }
  if (/poster|flyer|banner|roll-up|flex/.test(text)) {
    return 'Posters, Flyers & Banners';
  }
  if (/sticker|label|decal/.test(text)) {
    return 'Custom Stickers & Labels';
  }
  if (/screen print|silk-screen|silkscreen|lanyard|pantone|carousel|bulk print|wide-format.*press|roll-to-roll/.test(text)) {
    return 'Custom Studio Production & Bulk Print Runs';
  }

  const fallback = services.find((service) => service.portfolioCategory === item.category);
  return fallback ? fallback.title : services[0]?.title || item.serviceCategory;
}

export function getWorksForProductionLine(
  items: PortfolioItem[],
  serviceTitle: string,
  services: ServiceItem[]
): PortfolioItem[] {
  return items.filter(
    (item) => !isVideoItem(item) && detectProductionLineTitle(item, services) === serviceTitle
  );
}
