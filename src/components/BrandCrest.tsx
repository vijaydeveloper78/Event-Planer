interface BrandCrestProps {
  tone?: 'light' | 'dark';
  compact?: boolean;
}

/**
 * Delicate monogram crest inspired by editorial wedding/event stationery.
 */
export default function BrandCrest({ tone = 'dark', compact = false }: BrandCrestProps) {
  const stroke = tone === 'light' ? '#FFFFFF' : '#4B3A3A';
  const leaf = tone === 'light' ? 'rgba(255,255,255,0.72)' : '#8D9E8E';
  const textMain = tone === 'light' ? 'text-white' : 'text-[#2B2121]';
  const textSub = tone === 'light' ? 'text-white/90' : 'text-[#6F5E5E]';

  return (
    <div
      className={`inline-flex flex-col items-center justify-center select-none ${
        compact ? 'scale-90' : ''
      }`}
    >
      <div className="relative flex h-16 w-20 items-center justify-center sm:h-18 sm:w-24">
        <svg
          viewBox="0 0 110 86"
          fill="none"
          aria-hidden="true"
          className="absolute inset-0 h-full w-full"
        >
          {/* Left botanical leaf arc */}
          <path
            d="M42 74 C22 66, 14 48, 22 28 C28 15, 40 9, 52 10"
            stroke={leaf}
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          <path d="M23 56 C15 53, 12 46, 16 40 C22 44, 25 50, 23 56Z" fill={leaf} fillOpacity="0.45" />
          <path d="M19 38 C14 33, 15 26, 21 23 C25 29, 24 35, 19 38Z" fill={leaf} fillOpacity="0.45" />
          <path d="M31 20 C29 13, 33 8, 39 9 C39 15, 36 20, 31 20Z" fill={leaf} fillOpacity="0.45" />
          {/* Right delicate arc */}
          <path
            d="M68 74 C88 66, 96 48, 88 28 C82 15, 70 9, 58 10"
            stroke={stroke}
            strokeOpacity="0.32"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
          <circle cx="55" cy="9" r="2" fill={leaf} fillOpacity="0.7" />
        </svg>

        <div className="relative z-10 flex flex-col items-center pt-1 leading-none">
          <span className={`font-script text-[1.65rem] font-bold sm:text-[1.85rem] ${textMain}`}>
            P.K
          </span>
          <span
            className={`mt-0.5 text-[9px] font-semibold tracking-[0.26em] uppercase ${textSub}`}
          >
            Events
          </span>
        </div>
      </div>
    </div>
  );
}
