import {
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { type FormEvent, useEffect, useState } from 'react';
import {
  BUSINESS_INFO,
  SERVICES,
  buildWhatsAppUrl,
  getTelHref,
  hasRealValue,
} from '../data/business';

interface ContactAndEnquirySectionProps {
  preselectedEvent: string;
  preselectedPackage: string;
  onMissingPhoneClick: () => void;
}

export default function ContactAndEnquirySection({
  preselectedEvent,
  preselectedPackage,
  onMissingPhoneClick,
}: ContactAndEnquirySectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [eventType, setEventType] = useState('Birthday');
  const [eventDate, setEventDate] = useState('');
  const [location, setLocation] = useState('');
  const [selectedPkg, setSelectedPkg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedMessage, setSubmittedMessage] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedEvent) {
      const matched = SERVICES.find(
        (s) =>
          s.name.toLowerCase() === preselectedEvent.toLowerCase() ||
          s.galleryCategory.toLowerCase() === preselectedEvent.toLowerCase()
      );
      setEventType(matched ? matched.name : preselectedEvent);
    }
  }, [preselectedEvent]);

  useEffect(() => {
    if (preselectedPackage) {
      setSelectedPkg(preselectedPackage);
    }
  }, [preselectedPackage]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanPhone = phone.replace(/[^\d+\s-]/g, '').trim();
    const digitCount = cleanPhone.replace(/\D/g, '').length;
    const cleanLocation = location.trim();

    if (!cleanName) {
      setErrorMsg('Please enter your name.');
      return;
    }
    if (digitCount < 10) {
      setErrorMsg('Please enter a valid 10-digit phone number.');
      return;
    }
    if (!eventDate) {
      setErrorMsg('Please select your event date.');
      return;
    }
    if (!cleanLocation) {
      setErrorMsg('Please enter the event location or area.');
      return;
    }

    setErrorMsg('');
    const message = [
      `Hello ${BUSINESS_INFO.name}!`,
      'I would like to send a decoration booking enquiry:',
      `• Name: ${cleanName}`,
      `• Phone: ${cleanPhone}`,
      `• Event: ${eventType}`,
      selectedPkg ? `• Package: ${selectedPkg} (Price on request)` : '',
      `• Date: ${eventDate}`,
      `• Location: ${cleanLocation}`,
    ]
      .filter(Boolean)
      .join('\n');

    setSubmittedMessage(message);
    setCopied(false);

    const url = buildWhatsAppUrl(message);
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.click();
  };

  const handleCopyMessage = async () => {
    if (!submittedMessage) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const telHref = getTelHref();
  const hasInsta = hasRealValue(BUSINESS_INFO.instagramUrl);
  const directWa = buildWhatsAppUrl(
    `Hello ${BUSINESS_INFO.name}! I would like to ask about booking and your location.`
  );

  return (
    <section
      id="enquiry"
      className="relative bg-[#CFA8A3]/55 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Top strip headline echoing "Get on the list" */}
        <div className="flex flex-col items-start justify-between gap-4 border-b border-[#9E636B]/20 pb-8 md:flex-row md:items-center">
          <div>
            <p className="font-script text-[clamp(2rem,3.6vw,2.65rem)] font-semibold text-[#7A424A]">
              Book Your Date
            </p>
            <h2 className="font-serif-display text-2xl font-semibold text-[#2B2121] sm:text-3xl">
              Send an instant enquiry on WhatsApp
            </h2>
          </div>
          <a
            href={directWa}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-[#7A424A] shadow-sm hover:bg-[#FAF5F3] transition-colors whitespace-nowrap"
          >
            <MessageCircle className="h-4 w-4 text-[#25D366]" />
            <span>Chat Directly on WhatsApp</span>
          </a>
        </div>

        {/* Form + Google Map / Contact Split */}
        <div
          id="contact"
          className="mt-10 grid scroll-mt-24 grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch"
        >
          {/* Enquiry Form */}
          <div className="rounded-2xl border border-white/70 bg-white p-6 shadow-sm sm:p-7 lg:col-span-6">
            <h3 className="font-serif-display text-2xl font-semibold text-[#2B2121]">
              Booking Enquiry Form
            </h3>
            <p className="mt-1 text-sm text-[#6F5E5E]">
              Fill in your details to automatically prepare your WhatsApp message.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="enq-name"
                    className="mb-1 block text-xs font-semibold text-[#4C3D3D]"
                  >
                    Your Name
                  </label>
                  <input
                    id="enq-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Rahul Sharma"
                    className="min-h-[44px] w-full rounded-lg border border-[#DEC7C4] bg-[#FAF5F3] px-3.5 py-2 text-sm text-[#2B2121] placeholder:text-[#9A8888] focus:border-[#9E636B] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="enq-phone"
                    className="mb-1 block text-xs font-semibold text-[#4C3D3D]"
                  >
                    Phone Number
                  </label>
                  <input
                    id="enq-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10-digit number"
                    className="min-h-[44px] w-full rounded-lg border border-[#DEC7C4] bg-[#FAF5F3] px-3.5 py-2 text-sm text-[#2B2121] placeholder:text-[#9A8888] focus:border-[#9E636B] focus:outline-none tabular-nums"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="enq-event"
                    className="mb-1 block text-xs font-semibold text-[#4C3D3D]"
                  >
                    Event Type
                  </label>
                  <select
                    id="enq-event"
                    value={eventType}
                    onChange={(e) => setEventType(e.target.value)}
                    className="min-h-[44px] w-full rounded-lg border border-[#DEC7C4] bg-[#FAF5F3] px-3.5 py-2 text-sm text-[#2B2121] focus:border-[#9E636B] focus:outline-none"
                  >
                    {SERVICES.map((service) => (
                      <option key={service.id} value={service.name}>
                        {service.name}
                      </option>
                    ))}
                    <option value="Other Event">Other Event</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="enq-date"
                    className="mb-1 block text-xs font-semibold text-[#4C3D3D]"
                  >
                    Event Date
                  </label>
                  <input
                    id="enq-date"
                    type="date"
                    required
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="min-h-[44px] w-full rounded-lg border border-[#DEC7C4] bg-[#FAF5F3] px-3.5 py-2 text-sm text-[#2B2121] focus:border-[#9E636B] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className={selectedPkg ? '' : 'sm:col-span-2'}>
                  <label
                    htmlFor="enq-location"
                    className="mb-1 block text-xs font-semibold text-[#4C3D3D]"
                  >
                    Event Location / Area
                  </label>
                  <input
                    id="enq-location"
                    type="text"
                    required
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. Goshala Road, Ratlam"
                    className="min-h-[44px] w-full rounded-lg border border-[#DEC7C4] bg-[#FAF5F3] px-3.5 py-2 text-sm text-[#2B2121] placeholder:text-[#9A8888] focus:border-[#9E636B] focus:outline-none"
                  />
                </div>

                {selectedPkg && (
                  <div>
                    <label
                      htmlFor="enq-pkg"
                      className="mb-1 block text-xs font-semibold text-[#4C3D3D]"
                    >
                      Package
                    </label>
                    <select
                      id="enq-pkg"
                      value={selectedPkg}
                      onChange={(e) => setSelectedPkg(e.target.value)}
                      className="min-h-[44px] w-full rounded-lg border border-[#DEC7C4] bg-[#FAF5F3] px-3.5 py-2 text-sm text-[#2B2121] focus:border-[#9E636B] focus:outline-none"
                    >
                      <option value="Basic">Basic</option>
                      <option value="Standard">Standard</option>
                      <option value="Premium">Premium</option>
                    </select>
                  </div>
                )}
              </div>

              {errorMsg && (
                <p
                  role="alert"
                  className="rounded-lg border border-[#C6747D]/45 bg-[#F9E8EA] px-3.5 py-2 text-xs font-medium text-[#7A343D]"
                >
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#A4666E] px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#8A5058] transition-colors cursor-pointer"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Send Enquiry on WhatsApp</span>
              </button>
            </form>

            {submittedMessage && (
              <div className="mt-4 rounded-xl border border-[#C9A4A2] bg-[#FAF5F3] p-4">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#25D366]" />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold text-[#2B2121]">
                      Your WhatsApp message is ready!
                    </p>
                    <pre className="mt-2 whitespace-pre-wrap rounded-lg bg-white p-2.5 font-[family-name:var(--font-sans)] text-xs leading-relaxed text-[#4C3D3D]">
                      {submittedMessage}
                    </pre>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <a
                        href={buildWhatsAppUrl(submittedMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-[#A4666E] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#8A5058]"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        <span>Open WhatsApp</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyMessage}
                        className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-[#CFA8A3] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#5B4242] hover:bg-[#F5ECEB] cursor-pointer"
                      >
                        <Copy className="h-3.5 w-3.5" />
                        <span>{copied ? 'Copied!' : 'Copy Message'}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Contact Card + Google Map Embed */}
          <div className="flex flex-col overflow-hidden rounded-2xl border border-white/70 bg-white shadow-sm lg:col-span-6">
            <div className="relative min-h-[260px] flex-1 bg-[#EAE0DE]">
              <iframe
                title="P.K Events Location Map - Ratlam"
                src={BUSINESS_INFO.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[260px] w-full border-0"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-2 sm:p-6">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#9E636B]" />
                <div>
                  <p className="text-xs font-semibold text-[#2B2121]">Address</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#5C4C4C]">
                    {BUSINESS_INFO.address}
                  </p>
                  <a
                    href={BUSINESS_INFO.mapsSearchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-[#9E636B] hover:underline"
                  >
                    <span>Get Directions</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>

              <div className="space-y-2.5">
                <div className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#9E636B]" />
                  <div>
                    <p className="text-xs font-semibold text-[#2B2121]">Hours</p>
                    <p className="text-xs text-[#5C4C4C]">{BUSINESS_INFO.hours}</p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#9E636B]" />
                  <div>
                    <p className="text-xs font-semibold text-[#2B2121]">Phone / WA</p>
                    {telHref ? (
                      <a
                        href={telHref}
                        className="text-xs text-[#5C4C4C] hover:text-[#9E636B]"
                      >
                        {BUSINESS_INFO.phoneDisplay}
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={onMissingPhoneClick}
                        className="text-xs text-[#5C4C4C] hover:text-[#9E636B] cursor-pointer"
                      >
                        {BUSINESS_INFO.phoneDisplay}
                      </button>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Instagram className="mt-0.5 h-4 w-4 shrink-0 text-[#9E636B]" />
                  <div>
                    <p className="text-xs font-semibold text-[#2B2121]">Instagram</p>
                    {hasInsta ? (
                      <a
                        href={BUSINESS_INFO.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-[#9E636B] hover:underline"
                      >
                        View Profile
                      </a>
                    ) : (
                      <p className="text-xs text-[#5C4C4C]">
                        {BUSINESS_INFO.instagramUrl}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
