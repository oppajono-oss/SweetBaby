import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Categories from './components/Categories';
import Packages from './components/Packages';
import PromoSection from './components/PromoSection';
import RentalSection from './components/RentalSection';
import StoreGallery from './components/StoreGallery';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import LocationSection from './components/LocationSection';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

const App = () => {
  return (
    <div className="min-h-screen bg-white font-inter">
      <Header />
      <main>
        <Hero />
        <Categories />
        <Packages />
        <PromoSection />
        <RentalSection />
        <StoreGallery />
        <Testimonials />
        <FAQ />
        <LocationSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
};

export default App;
