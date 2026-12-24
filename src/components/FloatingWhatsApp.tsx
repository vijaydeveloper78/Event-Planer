import { MessageCircle } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/business';

export default function FloatingWhatsApp() {
  const url = buildWhatsAppUrl(
    `Hello ${BUSINESS_INFO.name}! I would like to enquire about event decoration booking.`
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Send an enquiry on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgba(37,211,102,0.4)] transition-transform duration-150 hover:scale-105 hover:bg-[#1EBE5B] sm:h-auto sm:w-auto sm:gap-2 sm:px-5 sm:py-3"
    >
      <MessageCircle className="h-6 w-6 shrink-0" />
      <span className="hidden text-sm font-semibold sm:inline whitespace-nowrap">
        Chat on WhatsApp
      </span>
    </a>
  );
}
