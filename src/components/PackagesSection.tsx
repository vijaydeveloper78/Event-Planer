import { ArrowRight, Check, MessageCircle } from 'lucide-react';
import {
  BOOKING_STEPS,
  BUSINESS_INFO,
  GALLERY_PLACEHOLDERS,
  PACKAGES,
  buildWhatsAppUrl,
  type PackageTier,
} from '../data/business';

interface PackagesSectionProps {
  onSelectPackage: (packageName: string) => void;
}

const PKG_PHOTOS = [
  GALLERY_PLACEHOLDERS[0].image,
  GALLERY_PLACEHOLDERS[2].image,
  GALLERY_PLACEHOLDERS[3].image,
];

export default function PackagesSection({ onSelectPackage }: PackagesSectionProps) {
  const quoteUrl = buildWhatsAppUrl(
    `Hello ${BUSINESS_INFO.name}! I would like to know more about your packages and pricing.`
  );

  return (
    <section
      id="packages"
      className="relative overflow-hidden bg-[#232020] py-20 text-white sm:py-24"
    >
      {/* Subtle dark ambient background image */}
      <img
        src={GALLERY_PLACEHOLDERS[5].image}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-14"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Copy Column (mirrors "South Florida Weddings") */}
          <div className="lg:col-span-4">
            <p className="font-script text-[clamp(2.1rem,3.6vw,2.75rem)] font-semibold text-[#DFB9B3]">
              Decoration Packages
            </p>
            <h2 className="mt-1 font-serif-display text-[clamp(1.8rem,3vw,2.35rem)] font-semibold leading-tight text-white">
              Ratlam Events &amp; Celebrations
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#D8D0CE]">
              Every celebration is unique — that is why all packages are{' '}
              <strong className="font-semibold text-[#F2D5D0]">
                “Price on request”
              </strong>
              . We share an exact custom quote directly on WhatsApp based on your
              venue and theme.
            </p>

            <a
              href={quoteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#A4666E] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#8A5058] transition-colors whitespace-nowrap"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp Quote</span>
            </a>
          </div>

          {/* Right 3 Pink-Bordered Framed Package Cards */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 lg:col-span-8">
            {PACKAGES.map((pkg: PackageTier, idx: number) => (
              <article
                key={pkg.id}
                className="flex flex-col justify-between rounded-lg border border-[#D4ABA5]/75 bg-[#2B2626]/90 p-3.5 transition-colors hover:border-[#F0CFC9]"
              >
                <div>
                  <div className="overflow-hidden rounded">
                    <img
                      src={PKG_PHOTOS[idx]}
                      alt={`${pkg.name} package decoration sample`}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="aspect-[4/3] w-full object-cover"
                    />
                  </div>

                  <div className="mt-3.5 text-center">
                    <h3 className="font-serif-display text-2xl font-semibold text-white">
                      {pkg.name}
                    </h3>
                    <p className="mt-0.5 text-xs font-semibold tracking-wide text-[#DFB9B3]">
                      {pkg.priceLabel}
                    </p>
                  </div>

                  <ul className="mt-3.5 space-y-2 border-t border-white/10 pt-3">
                    {pkg.includes.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2 text-xs leading-relaxed text-[#E3DCDA]"
                      >
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#DFB9B3]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPackage(pkg.name)}
                  className="mt-4 inline-flex min-h-[40px] w-full items-center justify-center rounded-full bg-[#A4666E] px-4 py-2 text-xs font-semibold text-white hover:bg-[#8A5058] transition-colors cursor-pointer"
                >
                  Request Quote
                </button>
              </article>
            ))}
          </div>
        </div>

        {/* How Booking Works Strip inside dark section */}
        <div className="mt-16 border-t border-white/12 pt-10">
          <p className="text-center font-script text-2xl font-semibold text-[#DFB9B3] sm:text-3xl">
            How Booking Works
          </p>
          <ol className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {BOOKING_STEPS.map((item, idx) => (
              <li
                key={item.step}
                className="relative flex flex-col rounded-lg border border-white/12 bg-white/[0.04] p-4 text-center"
              >
                <div className="flex items-center justify-center gap-2">
                  <span className="text-xs font-semibold tabular-nums text-[#DFB9B3]">
                    Step {item.step}
                  </span>
                  {idx < BOOKING_STEPS.length - 1 && (
                    <ArrowRight
                      aria-hidden="true"
                      className="hidden h-3.5 w-3.5 text-[#DFB9B3]/60 lg:block"
                    />
                  )}
                </div>
                <h3 className="mt-1.5 font-serif-display text-xl font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#CFC6C4]">
                  {item.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
