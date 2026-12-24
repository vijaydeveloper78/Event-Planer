import { GALLERY_PLACEHOLDERS, WHY_CIRCLES } from '../data/business';

interface WhyChooseCirclesSectionProps {
  onPackagesClick: () => void;
}

export default function WhyChooseCirclesSection({
  onPackagesClick,
}: WhyChooseCirclesSectionProps) {
  return (
    <section className="relative overflow-hidden bg-[#CFA8A3] py-20 sm:py-28">
      {/* Decorative scattered circular mini photo bubbles framing the edges (matching reference) */}
      <div aria-hidden="true" className="pointer-events-none hidden lg:block">
        <img
          src={GALLERY_PLACEHOLDERS[0].image}
          alt=""
          className="animate-soft-float absolute left-[7%] top-8 h-16 w-16 rounded-full border-2 border-white/70 object-cover shadow-md"
        />
        <img
          src={GALLERY_PLACEHOLDERS[1].image}
          alt=""
          className="absolute left-[22%] top-6 h-10 w-10 rounded-full border-2 border-white/60 object-cover opacity-85"
        />
        <img
          src={GALLERY_PLACEHOLDERS[5].image}
          alt=""
          className="absolute right-[10%] top-6 h-14 w-14 rounded-full border-2 border-white/70 object-cover shadow-md"
        />
        <img
          src={GALLERY_PLACEHOLDERS[7].image}
          alt=""
          className="animate-soft-float absolute left-[3%] top-[36%] h-14 w-14 rounded-full border-2 border-white/65 object-cover shadow-sm"
        />
        <img
          src={GALLERY_PLACEHOLDERS[3].image}
          alt=""
          className="absolute right-[4%] top-[28%] h-16 w-16 rounded-full border-2 border-white/70 object-cover shadow-md"
        />
        <img
          src={GALLERY_PLACEHOLDERS[2].image}
          alt=""
          className="absolute right-[6%] bottom-16 h-18 w-18 rounded-full border-2 border-white/65 object-cover shadow-md"
        />
        <img
          src={GALLERY_PLACEHOLDERS[6].image}
          alt=""
          className="absolute left-[4%] bottom-20 h-11 w-11 rounded-full border-2 border-white/60 object-cover opacity-85"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <p className="font-script text-[clamp(2.1rem,3.8vw,2.8rem)] font-semibold text-white/95">
          Why Choose Us
        </p>
        <h2 className="mx-auto mt-1 max-w-xl font-serif-display text-[clamp(1.95rem,3.8vw,2.8rem)] font-semibold leading-tight text-white">
          Crafting Celebrations That Feel Effortless &amp; Special
        </h2>

        {/* 3 Large Circular Framed Photos */}
        <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
          {WHY_CIRCLES.map((item) => (
            <div key={item.title} className="flex flex-col items-center">
              <div className="h-48 w-48 overflow-hidden rounded-full border-4 border-white/85 shadow-lg sm:h-52 sm:w-52">
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
              <h3 className="mt-5 font-serif-display text-xl font-semibold text-white">
                {item.title}
              </h3>
              <p className="mt-2 max-w-[260px] text-xs leading-relaxed text-[#2E2121] sm:text-sm">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-11">
          <button
            type="button"
            onClick={onPackagesClick}
            className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-white px-7 py-2.5 text-sm font-semibold text-[#7A4A51] shadow-sm hover:bg-[#FAF5F3] transition-colors cursor-pointer"
          >
            View Packages
          </button>
        </div>
      </div>
    </section>
  );
}
