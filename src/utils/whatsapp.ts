import { PortfolioCategory, PortfolioItem } from '../data/studioData';

export interface QuoteFormData {
  serviceCategory: string;
  quantity: string;
  notes: string;
  location: string;
  customerName: string;
}

export interface QuoteValidationErrors {
  serviceCategory?: string;
  quantity?: string;
  location?: string;
}

export interface QuoteValidationResult {
  isValid: boolean;
  errors: QuoteValidationErrors;
}

export function validateQuoteForm(data: QuoteFormData): QuoteValidationResult {
  const errors: QuoteValidationErrors = {};

  if (!data.serviceCategory || !data.serviceCategory.trim()) {
    errors.serviceCategory = 'Please select a service category.';
  }

  if (!data.quantity || !data.quantity.trim()) {
    errors.quantity = 'Please enter an estimated quantity or dimensions.';
  }

  if (!data.location || !data.location.trim()) {
    errors.location = 'Please enter your delivery or installation location.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function formatWhatsAppMessage(data: QuoteFormData): string {
  const lines: string[] = [
    'Hello J Graphics, I would like to request a quote / place an order:',
    '',
    `*Service:* ${data.serviceCategory.trim() || 'Not specified'}`,
    `*Estimated Quantity / Size:* ${data.quantity.trim() || 'Not specified'}`,
    `*Delivery / Installation Location:* ${data.location.trim() || 'Not specified'}`,
  ];

  if (data.customerName && data.customerName.trim()) {
    lines.push(`*Name / Business:* ${data.customerName.trim()}`);
  }

  if (data.notes && data.notes.trim()) {
    lines.push(`*Customization Notes:* ${data.notes.trim()}`);
  }

  lines.push('', 'Please share pricing and turnaround timeline. Thank you!');
  return lines.join('\n');
}

export function buildWhatsAppUrl(phoneDigits: string, message: string): string {
  const cleanDigits = phoneDigits.replace(/\D/g, '');
  return `https://wa.me/${cleanDigits}?text=${encodeURIComponent(message)}`;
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
