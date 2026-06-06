import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import HeroSection from './components/HeroSection';
import ServicesSection from './components/ServicesSection';
import AboutSection from './components/AboutSection';
import PartnerLogosSection from './components/PartnerLogosSection';
import CinematicVideoSection from './components/CinematicVideoSection';
import PortfolioSection from './components/PortfolioSection';
import GolfTournamentSection from './components/GolfTournamentSection';
import BlogSection from './components/BlogSection';
import WarrantySection from './components/WarrantySection';
import ServiceAreaSection from './components/ServiceAreaSection';
import TestimonialsSection from './components/TestimonialsSection';
import RoofCalculatorSection from './components/RoofCalculatorSection';
import ContactSection from './components/ContactSection';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background-50">
      <Navbar />
      <main>
        <HeroSection />
        <ServicesSection />
        <AboutSection />
        <PartnerLogosSection />
        <CinematicVideoSection />
        <PortfolioSection />
        <GolfTournamentSection />
        <BlogSection />
        <WarrantySection />
        <ServiceAreaSection />
        <TestimonialsSection />
        <RoofCalculatorSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}