import { ChevronDown, ExternalLink, Star } from 'lucide-react';
import { useState } from 'react';
import {
  BUSINESS_INFO,
  FAQ_ITEMS,
  GALLERY_PLACEHOLDERS,
  hasRealValue,
} from '../data/business';

interface FaqAndReviewsSectionProps {
  onEnquireClick: () => void;
}

export default function FaqAndReviewsSection({
  onEnquireClick,
}: FaqAndReviewsSectionProps) {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  const googleReviewHref = hasRealValue(BUSINESS_INFO.googleReviewsUrl)
    ? BUSINESS_INFO.googleReviewsUrl
    : BUSINESS_INFO.mapsSearchUrl;

  const fullStars = Math.floor(BUSINESS_INFO.googleRating);

  return (
    <section
      id="reviews"
      className="relative bg-[#F5ECEB] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left Staggered Photos (matching reference screenshot) */}
          <div className="hidden lg:flex lg:col-span-3 flex-col gap-5">
            <div className="ml-6 w-40 overflow-hidden rounded-xl border-4 border-white shadow-md">
              <img
                src={GALLERY_PLACEHOLDERS[1].image}
                alt={GALLERY_PLACEHOLDERS[1].alt}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="aspect-[3/4] w-full object-cover"
              />
            </div>
            <div className="w-48 overflow-hidden rounded-xl border-4 border-white shadow-md">
              <img
                src={GALLERY_PLACEHOLDERS[0].image}
                alt={GALLERY_PLACEHOLDERS[0].alt}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>

          {/* Center Accordion FAQ + Google Rating */}
          <div className="mx-auto w-full max-w-lg lg:col-span-6">
            <p className="text-center font-script text-[clamp(2rem,3.6vw,2.6rem)] font-semibold text-[#9E636B]">
              You may be wondering...
            </p>

            <div className="mt-6 space-y-2.5">
              {FAQ_ITEMS.map((faq) => {
                const isOpen = openId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="overflow-hidden rounded-md bg-[#DEC2BD]"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenId(isOpen ? '' : faq.id)}
                      className="flex min-h-[48px] w-full items-center justify-between gap-3 px-4 py-3 text-left text-sm font-medium text-[#2B2121] hover:bg-[#D5B5AF] transition-colors cursor-pointer"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#5B4242] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-white/40 bg-[#EFE1DE] px-4 py-3 text-sm leading-relaxed text-[#4C3D3D]">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Google Rating Card (factual only — zero invented reviews) */}
            <div className="mt-7 flex flex-col items-center justify-between gap-4 rounded-xl border border-[#DFC0BC] bg-white p-5 text-center sm:flex-row sm:text-left">
              <div className="flex items-center gap-3.5">
                <span className="font-serif-display text-4xl font-bold tabular-nums text-[#2B2121]">
                  {BUSINESS_INFO.googleRating}
                </span>
                <div>
                  <div
                    className="flex items-center justify-center gap-0.5 sm:justify-start"
                    aria-label={`${BUSINESS_INFO.googleRating} out of 5 stars`}
                  >
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star
                        key={n}
                        className={`h-4 w-4 ${
                          n <= fullStars
                            ? 'fill-[#C88E46] text-[#C88E46]'
                            : 'fill-[#C88E46]/30 text-[#C88E46]/70'
                        }`}
                      />
                    ))}
                  </div>
                  <p className="mt-0.5 text-xs tabular-nums text-[#5C4C4C]">
                    Google Rating ({BUSINESS_INFO.googleReviewCount} reviews)
                  </p>
                </div>
              </div>

              <a
                href={googleReviewHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full border border-[#CFA8A3] bg-[#FAF5F3] px-4 py-2 text-xs font-semibold text-[#7A4A51] hover:bg-[#EFE1DE] transition-colors whitespace-nowrap"
              >
                <span>Read Reviews</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="mt-6 text-center">
              <p className="text-xs font-medium text-[#6F5E5E]">
                Don&apos;t see your question?
              </p>
              <button
                type="button"
                onClick={onEnquireClick}
                className="mt-0.5 font-script text-3xl font-semibold text-[#A4666E] hover:text-[#7A4A51] transition-colors cursor-pointer"
              >
                Let&apos;s Talk
              </button>
            </div>
          </div>

          {/* Right Portrait Photo */}
          <div className="hidden lg:flex lg:col-span-3 justify-end">
            <div className="w-52 overflow-hidden rounded-xl border-4 border-white shadow-lg">
              <img
                src={GALLERY_PLACEHOLDERS[4].image}
                alt={GALLERY_PLACEHOLDERS[4].alt}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="aspect-[3/4] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
