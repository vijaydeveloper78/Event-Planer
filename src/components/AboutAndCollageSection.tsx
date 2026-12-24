import { MessageCircle } from 'lucide-react';
import {
  BUSINESS_INFO,
  GALLERY_PLACEHOLDERS,
  buildWhatsAppUrl,
} from '../data/business';

interface AboutAndCollageSectionProps {
  onEnquireClick: () => void;
}

export default function AboutAndCollageSection({
  onEnquireClick,
}: AboutAndCollageSectionProps) {
  const whatsappUrl = buildWhatsAppUrl(
    `Hello ${BUSINESS_INFO.name}! I would like to know more about your decoration services.`
  );

  const leftTop = GALLERY_PLACEHOLDERS[1]; // Baby welcome
  const leftBottom = GALLERY_PLACEHOLDERS[6]; // Baby shower
  const rightTop = GALLERY_PLACEHOLDERS[3]; // Wedding stage
  const rightBottom = GALLERY_PLACEHOLDERS[4]; // Ring ceremony

  return (
    <section id="about" className="relative bg-[#FFFFFF] pb-16 pt-12 sm:pb-20 sm:pt-16">
      {/* About Split with Overlapping Corner Collages (matches reference screenshot) */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left Photo Pair */}
          <div className="hidden lg:flex lg:col-span-3 relative h-80 flex-col justify-center">
            <div className="absolute -left-2 top-0 w-36 overflow-hidden rounded-xl border-4 border-white shadow-md">
              <img
                src={leftTop.image}
                alt={leftTop.alt}
                referrerPolicy="no-referrer"
                className="aspect-[3/4] w-full object-cover"
              />
            </div>
            <div className="absolute bottom-2 right-0 w-40 overflow-hidden rounded-xl border-4 border-white shadow-lg">
              <img
                src={leftBottom.image}
                alt={leftBottom.alt}
                referrerPolicy="no-referrer"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>

          {/* Center Editorial Text */}
          <div className="mx-auto max-w-lg text-center lg:col-span-6">
            <p className="font-script text-[clamp(2rem,3.6vw,2.6rem)] font-semibold text-[#B0737B]">
              About P.K Events
            </p>
            <h2 className="mt-1 font-serif-display text-[clamp(1.9rem,3.6vw,2.65rem)] font-semibold leading-tight text-[#2B2121]">
              Crafting Beautiful Moments for Every Occasion
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#5C4C4C] sm:text-base">
              Located at 194, Goshala Road, Ramdev Ji Mandir, Ratlam,{' '}
              <strong className="font-semibold text-[#2B2121]">
                {BUSINESS_INFO.name}
              </strong>{' '}
              is available 24 hours for balloon decoration, warm light decoration, and
              wedding &amp; event planning. Every setup is tailored to your venue, theme,
              and color preferences with neat finishing.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#A4666E] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#8A5058] transition-colors whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Chat on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={onEnquireClick}
                className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#CFA8A3] bg-white px-6 py-2.5 text-sm font-semibold text-[#5B4242] hover:bg-[#F5ECEB] transition-colors whitespace-nowrap cursor-pointer"
              >
                Send Enquiry
              </button>
            </div>
          </div>

          {/* Right Photo Pair */}
          <div className="hidden lg:flex lg:col-span-3 relative h-80 flex-col justify-center">
            <div className="absolute left-0 top-1 w-36 overflow-hidden rounded-xl border-4 border-white shadow-md">
              <img
                src={rightTop.image}
                alt={rightTop.alt}
                referrerPolicy="no-referrer"
                className="aspect-[3/4] w-full object-cover"
              />
            </div>
            <div className="absolute -right-2 bottom-2 w-40 overflow-hidden rounded-xl border-4 border-white shadow-lg">
              <img
                src={rightBottom.image}
                alt={rightBottom.alt}
                referrerPolicy="no-referrer"
                className="aspect-[3/4] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Multi-Height Celebration Photo Strip (matching reference collage band) */}
      <div className="mx-auto mt-14 max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 items-center gap-3 sm:grid-cols-3 md:grid-cols-6 md:gap-3.5">
          <div className="flex flex-col gap-3">
            <div className="overflow-hidden rounded-lg shadow-sm">
              <img
                src={GALLERY_PLACEHOLDERS[2].image}
                alt={GALLERY_PLACEHOLDERS[2].alt}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <div className="overflow-hidden rounded-lg shadow-sm">
              <img
                src={GALLERY_PLACEHOLDERS[6].image}
                alt={GALLERY_PLACEHOLDERS[6].alt}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="aspect-[3/4] w-full object-cover"
              />
            </div>
          </div>

          <div className="overflow-hidden rounded-lg shadow-sm">
            <img
              src={GALLERY_PLACEHOLDERS[0].image}
              alt={GALLERY_PLACEHOLDERS[0].alt}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="aspect-[3/4] w-full object-cover md:h-64"
            />
          </div>

          <div className="overflow-hidden rounded-lg shadow-sm">
            <img
              src={GALLERY_PLACEHOLDERS[1].image}
              alt={GALLERY_PLACEHOLDERS[1].alt}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="aspect-[3/4] w-full object-cover md:h-52"
            />
          </div>

          <div className="overflow-hidden rounded-lg shadow-sm">
            <img
              src={GALLERY_PLACEHOLDERS[4].image}
              alt={GALLERY_PLACEHOLDERS[4].alt}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="aspect-[3/4] w-full object-cover md:h-60"
            />
          </div>

          <div className="overflow-hidden rounded-lg shadow-sm">
            <img
              src={GALLERY_PLACEHOLDERS[3].image}
              alt={GALLERY_PLACEHOLDERS[3].alt}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="aspect-[3/4] w-full object-cover md:h-68"
            />
          </div>

          <div className="flex flex-col gap-3">
            <div className="overflow-hidden rounded-lg shadow-sm">
              <img
                src={GALLERY_PLACEHOLDERS[5].image}
                alt={GALLERY_PLACEHOLDERS[5].alt}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="aspect-[3/4] w-full object-cover"
              />
            </div>
            <div className="overflow-hidden rounded-lg shadow-sm">
              <img
                src={GALLERY_PLACEHOLDERS[7].image}
                alt={GALLERY_PLACEHOLDERS[7].alt}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>
        </div>

        <p className="mt-4 text-center text-xs text-[#7E6B6B]">
          Sample demo decoration photos — replace with your actual event photos before
          publishing.
        </p>
      </div>
    </section>
  );
}
