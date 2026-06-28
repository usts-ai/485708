import React from "react";
import Header from "../components/Header";
import Hero from "../components/Hero";
import PropertyShowcase from "../components/PropertyShowcase";
import HowItWorks from "../components/HowItWorks";
import StatsSection from "../components/StatsSection";
import PricingSection from "../components/PricingSection";
import TestimonialsSection from "../components/TestimonialsSection";
import CtaSection from "../components/CtaSection";
import Footer from "../components/Footer";

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <PropertyShowcase />
        <HowItWorks />
        <StatsSection />
        <PricingSection />
        <TestimonialsSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
