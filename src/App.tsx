import { useCallback, useEffect, useState } from 'react';
import { NAV_ITEMS, SERVICES } from './data/business';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { VehicleShowcase } from './components/VehicleShowcase';
import { Services } from './components/Services';
import { BeforeAfter } from './components/BeforeAfter';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Gallery } from './components/Gallery';
import { About } from './components/About';
import { Reviews } from './components/Reviews';
import { Booking } from './components/Booking';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { FloatingCallButton } from './components/FloatingCallButton';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [selectedService, setSelectedService] = useState<string>(SERVICES[0].name);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-28% 0px -52% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToBooking = useCallback(() => {
    const bookingEl = document.getElementById('booking');
    if (bookingEl) {
      bookingEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectService = useCallback(
    (serviceName: string) => {
      setSelectedService(serviceName);
      scrollToBooking();
    },
    [scrollToBooking]
  );

  return (
    <div className="min-h-screen w-full bg-[#0A0A0A] text-[#F5F5F5]">
      <Navbar activeSection={activeSection} onBookClick={scrollToBooking} />

      <main>
        <Hero onBookClick={scrollToBooking} />
        <VehicleShowcase />
        <Services onSelectService={handleSelectService} />
        <BeforeAfter />
        <WhyChooseUs />
        <Gallery />
        <About />
        <Reviews />
        <Booking preselectedService={selectedService} />
        <Contact />
      </main>

      <Footer onSelectService={handleSelectService} />
      <FloatingCallButton />
    </div>
  );
}
