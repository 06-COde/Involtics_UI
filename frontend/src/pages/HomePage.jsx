import React from 'react';
import HeroSection from '../components/common/HeroSection';
import WhyChooseUs from '../components/common/WhyChooseUs';
import Testimonials from '../components/common/Testimonials';
import CallToAction from '../components/common/CallToAction';
import Footer from '../components/layout/Footer';

export default function HomePage() {
  return (
    <div style={{ display: "flex", flexDirection: "column" }}>
      <HeroSection />
      <WhyChooseUs />
      <Testimonials />
      <CallToAction />
      <Footer />
    </div>
  );
}