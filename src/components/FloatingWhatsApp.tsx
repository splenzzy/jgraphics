import { MessageCircle } from 'lucide-react';
import { BRAND_INFO } from '../data/studioData';

export function FloatingWhatsApp() {
  return (
    <a
      href={BRAND_INFO.whatsappBaseUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with J Graphics on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold text-sm shadow-lg transition-transform hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#111111]"
    >
      <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline whitespace-nowrap">WhatsApp Us</span>
    </a>
  );
}
