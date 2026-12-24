import { ArrowUpRight, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import {
  FEATURED_SERVICE_PILLARS,
  SERVICES,
  type GalleryCategory,
} from '../data/business';

interface ServicesSectionProps {
  onEnquireService: (serviceName: string) => void;
  onViewGalleryCategory: (category: GalleryCategory) => void;
}

export default function ServicesSection({
  onEnquireService,
  onViewGalleryCategory,
}: ServicesSectionProps) {
  const [showAll, setShowAll] = useState(true);

  return (
    <section
      id="services"
      className="relative bg-[#F5ECEB] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-script text-[clamp(2.1rem,3.8vw,2.75rem)] font-semibold text-[#B0737B]">
            Our Services
          </p>
          <h2 className="mt-1 font-serif-display text-[clamp(1.95rem,3.8vw,2.8rem)] font-semibold leading-tight text-[#2B2121]">
            Bespoke Decoration For Every Special Day
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#5C4C4C] sm:text-base">
            From intimate home surprises to grand wedding lighting — custom themes,
            balloons, and warm illumination for every occasion.
          </p>
        </div>

        {/* Signature 3-column cards with overlapping circular numbered badges (01, 02, 03) */}
        <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-7">
          {FEATURED_SERVICE_PILLARS.map((pillar) => (
            <article
              key={pillar.number}
              className="group relative flex flex-col items-center text-center"
            >
              {/* Circular Number Badge overlapping top of card */}
              <div className="relative z-10 -mb-5 flex h-10 w-10 items-center justify-center rounded-full bg-[#A4666E] text-xs font-bold tabular-nums text-white shadow-sm ring-4 ring-[#F5ECEB]">
                {pillar.number}
              </div>

              <button
                type="button"
                onClick={() => onEnquireService(pillar.enquireValue)}
                className="w-full overflow-hidden rounded-xl border border-white bg-white p-1.5 shadow-sm transition-transform duration-200 group-hover:-translate-y-1 cursor-pointer"
              >
                <img
                  src={pillar.image}
                  alt={pillar.alt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="aspect-[4/3] w-full rounded-lg object-cover"
                />
              </button>

              <h3 className="mt-5 font-serif-display text-xl font-semibold text-[#2B2121]">
                {pillar.title}
              </h3>
              <p className="mt-2 max-w-[260px] text-xs leading-relaxed text-[#5C4C4C] sm:text-[13px]">
                {pillar.description}
              </p>
            </article>
          ))}
        </div>

        {/* Toggle button */}
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#A4666E] px-7 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#8A5058] transition-colors cursor-pointer"
          >
            <span>{showAll ? 'Hide all 8 services' : 'See all 8 services'}</span>
            {showAll ? (
              <ChevronUp className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </button>
        </div>

        {/* Clean full directory of all 8 required services */}
        {showAll && (
          <div className="mt-10 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((service) => (
              <div
                key={service.id}
                className="flex flex-col justify-between rounded-xl border border-[#E6D4D1] bg-white p-4 transition-colors hover:border-[#B0737B]/60"
              >
                <div>
                  <p className="text-[11px] font-semibold tabular-nums text-[#9E636B]">
                    {service.number}
                    <span aria-hidden="true" className="mx-1.5 text-[#CFA8A3]">
                      ·
                    </span>
                    <span className="font-normal text-[#7A6666]">{service.hinLabel}</span>
                  </p>
                  <h3 className="mt-1.5 font-serif-display text-lg font-semibold text-[#2B2121]">
                    {service.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#5C4C4C]">
                    {service.description}
                  </p>
                </div>

                <div className="mt-3.5 flex items-center justify-between border-t border-[#F0E3E1] pt-2.5 text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => onEnquireService(service.name)}
                    className="inline-flex min-h-[34px] items-center gap-1 text-[#9E636B] hover:text-[#744047] cursor-pointer"
                  >
                    <span>Enquire</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onViewGalleryCategory(service.galleryCategory)}
                    className="min-h-[34px] text-[#6F5E5E] hover:text-[#2B2121] cursor-pointer"
                  >
                    Photos
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
