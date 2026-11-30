/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { PortfolioSection } from './components/PortfolioSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { FaqSection } from './components/FaqSection';
import { QuoteGeneratorSection } from './components/QuoteGeneratorSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { SERVICES, ServiceItem } from './data/studioData';
import { QuoteFormData } from './utils/whatsapp';

export default function App() {
  const [formData, setFormData] = useState<QuoteFormData>({
    serviceCategory: SERVICES[0].title,
    quantity: '',
    notes: '',
    location: '',
    customerName: '',
  });

  const scrollToQuote = () => {
    const quoteEl = document.getElementById('quote');
    if (quoteEl) {
      quoteEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectService = (service: ServiceItem) => {
    setFormData((prev) => ({
      ...prev,
      serviceCategory: service.title,
    }));
    scrollToQuote();
  };

  const handleRequestSimilar = (serviceCategory: string) => {
    setFormData((prev) => ({
      ...prev,
      serviceCategory,
    }));
    scrollToQuote();
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111111]">
      <Navbar onOrderNow={scrollToQuote} />
      <main className="flex-1">
        <HeroSection onRequestQuote={scrollToQuote} />
        <ServicesSection
          selectedService={formData.serviceCategory}
          onSelectService={handleSelectService}
        />
        <PortfolioSection onRequestSimilar={handleRequestSimilar} />
        <WhyChooseSection />
        <FaqSection onAskQuestion={scrollToQuote} />
        <QuoteGeneratorSection formData={formData} onChange={setFormData} />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
