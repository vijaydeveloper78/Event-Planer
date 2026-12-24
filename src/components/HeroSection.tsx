import { ArrowDown, MessageCircle, Phone } from 'lucide-react';
import {
  BUSINESS_INFO,
  GENERATED_MEDIA,
  buildWhatsAppUrl,
  getTelHref,
} from '../data/business';

interface HeroSectionProps {
  onMissingPhoneClick: () => void;
}

export default function HeroSection({ onMissingPhoneClick }: HeroSectionProps) {
  const whatsappUrl = buildWhatsAppUrl(
    `Hello ${BUSINESS_INFO.name}! I would like to enquire about event decoration.`
  );
  const telHref = getTelHref();

  return (
    <section id="top" className="relative w-full bg-[#FFFFFF]">
      {/* Full-bleed Hero visual with soft dreamy bottom fade into white */}
      <div className="relative flex min-h-[78svh] w-full items-center justify-center overflow-hidden sm:min-h-[82svh]">
        <img
          src={GENERATED_MEDIA.heroBackdrop}
          alt="P.K Events balloon arch and warm fairy-light decoration setup"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        {/* Balanced rose-charcoal scrim for crisp readable white typography */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#2A2024]/58 via-[#2E2226]/42 to-[#FFFFFF]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#FFFFFF] via-[#FFFFFF]/82 to-transparent"
        />

        {/* Centered Hero Content */}
        <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center px-4 pb-16 pt-32 text-center sm:px-6 sm:pt-36">
          <p className="font-script text-[clamp(1.65rem,3.4vw,2.4rem)] font-semibold text-[#FCEAE7] drop-shadow-[0_1px_6px_rgba(0,0,0,0.45)]">
            {BUSINESS_INFO.tagline}
          </p>

          <h1 className="mt-1 font-serif-display text-[clamp(2.4rem,5.8vw,4.35rem)] font-semibold leading-[1.06] tracking-tight text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.4)]">
            {BUSINESS_INFO.fullName}
          </h1>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/95 drop-shadow-[0_1px_6px_rgba(0,0,0,0.5)] sm:text-base">
            Birthday, Baby Welcome, Baby Shower, Anniversary, Room Surprise, Wedding,
            Ring Ceremony, and Light Decoration — available 24 hours in Ratlam.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#A4666E] px-6 py-2.5 text-sm font-semibold text-white shadow-md hover:bg-[#8A5058] transition-colors whitespace-nowrap"
            >
              <MessageCircle className="h-4 w-4 shrink-0" />
              <span>Chat on WhatsApp</span>
            </a>

            {telHref ? (
              <a
                href={telHref}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-[#DFC0BC] bg-white px-6 py-2.5 text-sm font-semibold text-[#4A3535] shadow-md hover:bg-[#F5ECEB] transition-colors whitespace-nowrap"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#9E636B]" />
                <span>Call Now</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={onMissingPhoneClick}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-[#DFC0BC] bg-white px-6 py-2.5 text-sm font-semibold text-[#4A3535] shadow-md hover:bg-[#F5ECEB] transition-colors whitespace-nowrap cursor-pointer"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#9E636B]" />
                <span>Call Now</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Overlapping circular scroll indicator button */}
      <div className="relative z-20 -mt-5 flex justify-center">
        <a
          href="#about"
          aria-label="Scroll down"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#A4666E] text-white shadow-md hover:bg-[#8A5058] transition-colors"
        >
          <ArrowDown className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
}
