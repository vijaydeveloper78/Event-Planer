import { ArrowLeft, ArrowRight, MessageCircle, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  BUSINESS_INFO,
  GALLERY_CATEGORIES,
  GALLERY_PLACEHOLDERS,
  buildWhatsAppUrl,
  type GalleryCategory,
  type GalleryPlaceholderItem,
} from '../data/business';

interface GallerySectionProps {
  activeCategory: GalleryCategory;
  onCategoryChange: (category: GalleryCategory) => void;
  onEnquireStyle: (eventType: string) => void;
}

export default function GallerySection({
  activeCategory,
  onCategoryChange,
  onEnquireStyle,
}: GallerySectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedItem, setSelectedItem] = useState<GalleryPlaceholderItem | null>(null);

  const filteredItems =
    activeCategory === 'All'
      ? GALLERY_PLACEHOLDERS
      : GALLERY_PLACEHOLDERS.filter((item) => item.category === activeCategory);

  useEffect(() => {
    setActiveIndex(0);
  }, [activeCategory]);

  useEffect(() => {
    if (!selectedItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedItem]);

  const count = filteredItems.length;
  const safeIndex = count > 0 ? activeIndex % count : 0;
  const prevItem = count > 1 ? filteredItems[(safeIndex - 1 + count) % count] : null;
  const currentItem = filteredItems[safeIndex];
  const nextItem = count > 1 ? filteredItems[(safeIndex + 1) % count] : null;

  const goPrev = () => {
    if (count > 1) setActiveIndex((prev) => (prev - 1 + count) % count);
  };

  const goNext = () => {
    if (count > 1) setActiveIndex((prev) => (prev + 1) % count);
  };

  return (
    <section
      id="gallery"
      className="relative overflow-hidden bg-[#FFFFFF] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-script text-[clamp(2.1rem,3.8vw,2.75rem)] font-semibold text-[#B0737B]">
            Our Portfolio
          </p>
          <h2 className="mt-1 font-serif-display text-[clamp(1.95rem,3.8vw,2.8rem)] font-semibold leading-tight text-[#2B2121]">
            Visualizing Your Dreams Into Reality
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#5C4C4C] sm:text-base">
            Filter by category to explore decoration ideas. These are sample demo
            photos — replace them with your actual event photos before publishing.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Gallery category filter"
          className="mt-8 flex items-center justify-start gap-2 overflow-x-auto pb-2 sm:justify-center"
        >
          {GALLERY_CATEGORIES.map((category) => {
            const isActive = category === activeCategory;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => onCategoryChange(category)}
                className={`min-h-[40px] rounded-full px-4 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer sm:text-sm ${
                  isActive
                    ? 'bg-[#A4666E] text-white shadow-sm'
                    : 'border border-[#DFC0BC] bg-white text-[#5C4C4C] hover:bg-[#F5ECEB] hover:text-[#2B2121]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Signature 3-Card Centered Showcase Carousel (matches reference screenshot) */}
        {currentItem && (
          <div className="relative mt-10 flex items-center justify-center gap-4 sm:gap-6">
            {/* Left Arrow */}
            {count > 1 && (
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous photo"
                className="absolute left-0 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#2B2121] text-white shadow-md hover:bg-[#9E636B] transition-colors cursor-pointer sm:left-2"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
            )}

            {/* Left Flanking Preview */}
            {prevItem && (
              <button
                type="button"
                onClick={goPrev}
                className="hidden md:block w-[24%] shrink-0 overflow-hidden rounded-xl border border-[#EFE2DF] opacity-75 shadow-sm transition-opacity hover:opacity-100 cursor-pointer"
              >
                <img
                  src={prevItem.image}
                  alt={prevItem.alt}
                  referrerPolicy="no-referrer"
                  className="aspect-[4/3] w-full object-cover"
                />
              </button>
            )}

            {/* Center Focal Card */}
            <button
              type="button"
              onClick={() => setSelectedItem(currentItem)}
              className="group relative w-full max-w-xl shrink-0 overflow-hidden rounded-2xl border-4 border-white shadow-[0_14px_38px_rgba(43,33,33,0.14)] cursor-pointer md:w-[48%]"
            >
              <img
                src={currentItem.image}
                alt={currentItem.alt}
                referrerPolicy="no-referrer"
                className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#231B1B]/85 via-[#231B1B]/35 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-4 text-left sm:p-5">
                <p className="text-xs font-medium text-[#F5DDD9]">
                  {currentItem.slotCode}
                  <span aria-hidden="true" className="mx-1.5 opacity-60">
                    ·
                  </span>
                  {currentItem.category}
                </p>
                <h3 className="mt-0.5 font-serif-display text-xl font-semibold text-white sm:text-2xl">
                  {currentItem.title}
                </h3>
              </div>
            </button>

            {/* Right Flanking Preview */}
            {nextItem && (
              <button
                type="button"
                onClick={goNext}
                className="hidden md:block w-[24%] shrink-0 overflow-hidden rounded-xl border border-[#EFE2DF] opacity-75 shadow-sm transition-opacity hover:opacity-100 cursor-pointer"
              >
                <img
                  src={nextItem.image}
                  alt={nextItem.alt}
                  referrerPolicy="no-referrer"
                  className="aspect-[4/3] w-full object-cover"
                />
              </button>
            )}

            {/* Right Arrow */}
            {count > 1 && (
              <button
                type="button"
                onClick={goNext}
                aria-label="Next photo"
                className="absolute right-0 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#2B2121] text-white shadow-md hover:bg-[#9E636B] transition-colors cursor-pointer sm:right-2"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>
        )}

        {/* Thumbnail quick strip */}
        {count > 1 && (
          <div className="mt-7 flex items-center justify-center gap-2 overflow-x-auto pb-1">
            {filteredItems.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={item.title}
                className={`h-14 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition-all cursor-pointer ${
                  idx === safeIndex
                    ? 'border-[#A4666E] opacity-100 shadow-sm'
                    : 'border-transparent opacity-55 hover:opacity-85'
                }`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Preview Lightbox Modal */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#231B1B]/75 p-4 backdrop-blur-sm"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-[#E6D4D1] bg-white p-5 shadow-2xl sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#9E636B]">
                  {selectedItem.slotCode}
                  <span aria-hidden="true" className="mx-1.5 text-[#CFA8A3]">
                    ·
                  </span>
                  {selectedItem.category}
                </p>
                <h3
                  id="gallery-modal-title"
                  className="mt-0.5 font-serif-display text-2xl font-semibold text-[#2B2121]"
                >
                  {selectedItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Close preview"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#DFC0BC] text-[#4A3535] hover:bg-[#F5ECEB] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 overflow-hidden rounded-xl border border-[#EFE2DF]">
              <img
                src={selectedItem.image}
                alt={selectedItem.alt}
                referrerPolicy="no-referrer"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>

            <p className="mt-3 text-xs text-[#6F5E5E]">{selectedItem.subtitle}</p>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <a
                href={buildWhatsAppUrl(
                  `Hello ${BUSINESS_INFO.name}! I would like a decoration style similar to "${selectedItem.category}" (${selectedItem.title}). Please share photos and a quote.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-full bg-[#A4666E] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#8A5058] transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Request Quote for This Style</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  const category = selectedItem.category;
                  setSelectedItem(null);
                  onEnquireStyle(category);
                }}
                className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-[#CFA8A3] px-5 py-2.5 text-sm font-semibold text-[#5B4242] hover:bg-[#F5ECEB] transition-colors cursor-pointer"
              >
                Fill Enquiry Form
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
