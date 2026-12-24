import { Cake, Heart, Lightbulb, Sparkles } from 'lucide-react';
import { GALLERY_PLACEHOLDERS } from '../data/business';

interface AndMoreAndCommitmentSectionProps {
  onContactClick: () => void;
}

const HIGHLIGHTS = [
  {
    icon: Sparkles,
    label: 'Custom Balloon Styling',
  },
  {
    icon: Cake,
    label: 'Birthday & Surprise',
  },
  {
    icon: Heart,
    label: 'Baby & Wedding Events',
  },
  {
    icon: Lightbulb,
    label: '24x7 Light Decoration',
  },
];

export default function AndMoreAndCommitmentSection({
  onContactClick,
}: AndMoreAndCommitmentSectionProps) {
  return (
    <>
      {/* "And more!" Icon Highlight Band (matches reference screenshot) */}
      <section className="bg-[#FAF5F3] py-14 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="font-script text-[clamp(2rem,3.6vw,2.6rem)] font-semibold text-[#B0737B]">
            And more!
          </p>
          <p className="mx-auto mt-1 max-w-md text-sm text-[#5C4C4C]">
            From cozy home corners to grand wedding venues — every detail is styled
            with care and neat finishing.
          </p>

          <div className="mt-10 grid grid-cols-2 gap-8 sm:grid-cols-4">
            {HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="flex flex-col items-center gap-3">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#E6C5C0] bg-white text-[#C48288] shadow-xs">
                    <Icon className="h-7 w-7 stroke-[1.5]" />
                  </div>
                  <p className="max-w-[130px] text-xs font-medium leading-snug text-[#4C3D3D] sm:text-sm">
                    {item.label}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* "Our Commitment" Split + Overlapping 3-Photo Collage */}
      <section className="bg-[#FFFFFF] py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-5">
              <p className="font-script text-[clamp(2rem,3.5vw,2.55rem)] font-semibold text-[#B0737B]">
                Our Commitment
              </p>
              <h2 className="mt-1 font-serif-display text-[clamp(1.95rem,3.6vw,2.65rem)] font-semibold leading-tight text-[#2B2121]">
                Your Vision, Our Clean Finishing
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#5C4C4C] sm:text-base">
                Whether it is a bedroom surprise, a baby welcome entrance, or grand
                wedding lighting — we arrive on time, set up cleanly, and share clear
                custom quotes directly on WhatsApp.
              </p>

              <div className="mt-7">
                <button
                  type="button"
                  onClick={onContactClick}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#A4666E] px-7 py-2.5 text-sm font-semibold text-white hover:bg-[#8A5058] transition-colors cursor-pointer"
                >
                  Contact Us
                </button>
              </div>
            </div>

            {/* Right 3-Photo Overlapping Collage */}
            <div className="lg:col-span-7">
              <div className="relative mx-auto grid max-w-md grid-cols-12 gap-3 sm:max-w-none">
                <div className="col-span-6 overflow-hidden rounded-xl border-4 border-white shadow-md mt-8">
                  <img
                    src={GALLERY_PLACEHOLDERS[2].image}
                    alt={GALLERY_PLACEHOLDERS[2].alt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="aspect-[3/4] w-full object-cover"
                  />
                </div>
                <div className="col-span-6 flex flex-col gap-3">
                  <div className="overflow-hidden rounded-xl border-4 border-white shadow-md">
                    <img
                      src={GALLERY_PLACEHOLDERS[7].image}
                      alt={GALLERY_PLACEHOLDERS[7].alt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="aspect-[4/3] w-full object-cover"
                    />
                  </div>
                  <div className="-ml-10 overflow-hidden rounded-xl border-4 border-white shadow-lg">
                    <img
                      src={GALLERY_PLACEHOLDERS[4].image}
                      alt={GALLERY_PLACEHOLDERS[4].alt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="aspect-[4/3] w-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
