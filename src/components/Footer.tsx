import { Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
import {
  BUSINESS_INFO,
  buildWhatsAppUrl,
  getTelHref,
  hasRealValue,
} from '../data/business';
import BrandCrest from './BrandCrest';

export default function Footer() {
  const year = new Date().getFullYear();
  const waUrl = buildWhatsAppUrl(
    `Hello ${BUSINESS_INFO.name}! I would like to send a decoration booking enquiry.`
  );
  const telHref = getTelHref();
  const hasInsta = hasRealValue(BUSINESS_INFO.instagramUrl);

  return (
    <footer className="w-full">
      {/* Cream Footer matching reference screenshot */}
      <div className="bg-[#FAF5ED] py-14">
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-10 px-4 sm:grid-cols-3 sm:px-6 lg:px-8">
          {/* Crest + Social Circles */}
          <div className="flex flex-col items-center sm:items-start">
            <BrandCrest tone="dark" />
            <div className="mt-4 flex items-center gap-2.5">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#B58285] text-white hover:bg-[#9E636B] transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
              {hasInsta ? (
                <a
                  href={BUSINESS_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#B58285] text-white hover:bg-[#9E636B] transition-colors"
                >
                  <Instagram className="h-4 w-4" />
                </a>
              ) : (
                <span
                  aria-label="Instagram placeholder"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#D7B9B7] text-white"
                >
                  <Instagram className="h-4 w-4" />
                </span>
              )}
              <a
                href={BUSINESS_INFO.mapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Google Maps"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#B58285] text-white hover:bg-[#9E636B] transition-colors"
              >
                <MapPin className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="text-center sm:text-left">
            <p className="text-xs font-semibold tracking-wider text-[#9E636B]">
              QUICK LINKS
            </p>
            <nav
              aria-label="Footer navigation"
              className="mt-3 flex flex-col gap-1.5 text-sm text-[#4C3D3D]"
            >
              <a href="#top" className="hover:text-[#9E636B]">Home</a>
              <a href="#about" className="hover:text-[#9E636B]">About</a>
              <a href="#services" className="hover:text-[#9E636B]">Services</a>
              <a href="#gallery" className="hover:text-[#9E636B]">Portfolio</a>
              <a href="#packages" className="hover:text-[#9E636B]">Packages</a>
              <a href="#contact" className="hover:text-[#9E636B]">Contact</a>
            </nav>
          </div>

          {/* Contact & Address */}
          <div className="text-center sm:text-left">
            <p className="text-xs font-semibold tracking-wider text-[#9E636B]">
              CONTACT US
            </p>
            <div className="mt-3 space-y-1 text-sm text-[#4C3D3D]">
              <p>{BUSINESS_INFO.hours}</p>
              <p className="inline-flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5 text-[#9E636B]" />
                {telHref ? (
                  <a href={telHref} className="hover:text-[#9E636B]">
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                ) : (
                  <span>{BUSINESS_INFO.phoneDisplay}</span>
                )}
              </p>
            </div>

            <p className="mt-5 text-xs font-semibold tracking-wider text-[#9E636B]">
              ADDRESS
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-[#4C3D3D]">
              {BUSINESS_INFO.address}
            </p>
          </div>
        </div>
      </div>

      {/* Mauve Bottom Copyright Bar */}
      <div className="bg-[#9E636B] px-4 py-3 text-center text-xs text-white/95">
        © {year} {BUSINESS_INFO.fullName} · Ratlam · Demo website (update [NUMBER]
        and [LINK] placeholders before publishing)
      </div>
    </footer>
  );
}
