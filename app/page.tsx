'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import ServicesSection from '@/components/ServicesSection';
import PricingSection from '@/components/PricingSection';
import AdvantagesSection from '@/components/AdvantagesSection';
import ProcessSection from '@/components/ProcessSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

export default function Home() {
  const [selectedService, setSelectedService] = useState<string>('');

  const handleServiceSelect = (serviceId: string, serviceName: string) => {
    setSelectedService(serviceName);
  };

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <ServicesSection />
        <PricingSection onServiceSelect={handleServiceSelect} />
        <AdvantagesSection />
        <ProcessSection />
        <ContactSection selectedService={selectedService} />
      </main>
      <Footer />
    </div>
  );
}
