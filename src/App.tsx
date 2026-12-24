import { X } from 'lucide-react';
import { useState } from 'react';
import AboutAndCollageSection from './components/AboutAndCollageSection';
import AndMoreAndCommitmentSection from './components/AndMoreAndCommitmentSection';
import ContactAndEnquirySection from './components/ContactAndEnquirySection';
import FaqAndReviewsSection from './components/FaqAndReviewsSection';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import Footer from './components/Footer';
import GallerySection from './components/GallerySection';
import HeroSection from './components/HeroSection';
import Navbar from './components/Navbar';
import PackagesSection from './components/PackagesSection';
import ServicesSection from './components/ServicesSection';
import WhyChooseCirclesSection from './components/WhyChooseCirclesSection';
import { BUSINESS_INFO, type GalleryCategory } from './data/business';

export default function App() {
  const [galleryCategory, setGalleryCategory] = useState<GalleryCategory>('All');
  const [preselectedEvent, setPreselectedEvent] = useState('');
  const [preselectedPackage, setPreselectedPackage] = useState('');
  const [showPhoneNotice, setShowPhoneNotice] = useState(false);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleEnquireEvent = (eventName: string) => {
    setPreselectedEvent(eventName);
    scrollToSection('enquiry');
  };

  const handleSelectPackage = (packageName: string) => {
    setPreselectedPackage(packageName);
    scrollToSection('enquiry');
  };

  const handleViewGalleryCategory = (category: GalleryCategory) => {
    setGalleryCategory(category);
    scrollToSection('gallery');
  };

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#2B2121]">
      <Navbar />

      {showPhoneNotice && (
        <div
          role="status"
          className="fixed bottom-22 left-4 right-4 z-50 mx-auto flex max-w-md items-start justify-between gap-3 rounded-xl border border-[#DFC0BC] bg-white px-4 py-3 text-sm text-[#2B2121] shadow-xl sm:left-5 sm:right-auto"
        >
          <p className="leading-snug">
            The phone number is currently a placeholder ({BUSINESS_INFO.phoneDisplay}).
            Add your real number to enable direct calling.
          </p>
          <button
            type="button"
            aria-label="Dismiss notice"
            onClick={() => setShowPhoneNotice(false)}
            className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[#9E636B] hover:bg-[#F5ECEB] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      <main>
        <HeroSection onMissingPhoneClick={() => setShowPhoneNotice(true)} />
        <AboutAndCollageSection onEnquireClick={() => scrollToSection('enquiry')} />
        <ServicesSection
          onEnquireService={handleEnquireEvent}
          onViewGalleryCategory={handleViewGalleryCategory}
        />
        <GallerySection
          activeCategory={galleryCategory}
          onCategoryChange={setGalleryCategory}
          onEnquireStyle={handleEnquireEvent}
        />
        <AndMoreAndCommitmentSection
          onContactClick={() => scrollToSection('contact')}
        />
        <WhyChooseCirclesSection
          onPackagesClick={() => scrollToSection('packages')}
        />
        <PackagesSection onSelectPackage={handleSelectPackage} />
        <FaqAndReviewsSection onEnquireClick={() => scrollToSection('enquiry')} />
        <ContactAndEnquirySection
          preselectedEvent={preselectedEvent}
          preselectedPackage={preselectedPackage}
          onMissingPhoneClick={() => setShowPhoneNotice(true)}
        />
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
