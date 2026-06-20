import React from 'react';
import { useLenis } from '@/hooks/useLenis';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BackToTop from '@/components/BackToTop';
import HeroSection from '@/sections/HeroSection';
import InformationSection from '@/sections/InformationSection';
import NewsSection from '@/sections/NewsSection';
import BusinessContentSection from '@/sections/BusinessContentSection';
import SolutionsSection from '@/sections/SolutionsSection';
import ProductSection from '@/sections/ProductSection';
import CTACardsSection from '@/sections/CTACardsSection';

const App: React.FC = () => {
  useLenis();

  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <InformationSection />
        <NewsSection />
        <BusinessContentSection />
        <SolutionsSection />
        <ProductSection />
        <CTACardsSection />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
};

export default App;
