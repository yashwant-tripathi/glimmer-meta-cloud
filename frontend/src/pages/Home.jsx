import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import WhyChooseUsSection from '../components/WhyChooseUsSection';
import FeaturedCategoriesGrid from '../components/FeaturedCategoriesGrid';
import FeaturedProductsGrid from '../components/FeaturedProductsGrid';
import CustomerReviewsCarousel from '../components/CustomerReviewsCarousel';
import InstagramGallery from '../components/InstagramGallery';
import ContactFormSection from '../components/ContactFormSection';
import Footer from '../components/Footer';
import FloatingWhatsAppButton from '../components/FloatingWhatsAppButton';
import BackToTopButton from '../components/BackToTopButton';
import LoadingScreen from '../components/LoadingScreen';

export default function Home() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1800);
    return () => clearTimeout(t);
  }, []);

  if (loading) return <LoadingScreen />;

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#fdf8f5' }}>
      <Header />

      {/* Main content — padded top for fixed header */}
      <main style={{ paddingTop: 64 }}>
        <HeroSection />
        <WhyChooseUsSection />
        <FeaturedCategoriesGrid />
        <FeaturedProductsGrid />
        <CustomerReviewsCarousel />
        <InstagramGallery />
        <ContactFormSection />
        <Footer />
      </main>

      {/* Floating actions */}
      <FloatingWhatsAppButton />
      <BackToTopButton />
    </div>
  );
}
