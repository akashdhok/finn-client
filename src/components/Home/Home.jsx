import React, { useState } from "react";
import Navbar from "./Navbar";
import HeroSection from "./HeroSection";
import Products from "./Products";
import WhyChooseFinaster from "./WhyChooseFinaster";
import CTASection from "./CTASection";
import Footer from "./Footer";
import PresentationModal from "./PresentationModal";

const Home = () => {
  const [isPresentationOpen, setIsPresentationOpen] = useState(false);

  return (
    <div className="bg-[#02050e] min-h-screen text-white selection:bg-amber-500/30">
      {/* Navigation Header */}
      <Navbar onOpenPresentation={() => setIsPresentationOpen(true)} />

      {/* Hero Section & Stats Bar (Screenshot 4 & 1) */}
      <HeroSection onOpenPresentation={() => setIsPresentationOpen(true)} />

      {/* Our Products Grid (Screenshot 1) */}
      <Products />

      {/* Why Choose Finaster Feature Grid (Screenshot 2) */}
      <WhyChooseFinaster />

      {/* Ready to Start Trading CTA Banner (Screenshot 3) */}
      <CTASection />

      {/* Footer (Screenshot 3) */}
      <Footer onOpenPresentation={() => setIsPresentationOpen(true)} />

      {/* 19-Slide Interactive Pitch Deck Presentation Modal */}
      <PresentationModal
        isOpen={isPresentationOpen}
        onClose={() => setIsPresentationOpen(false)}
      />
    </div>
  );
};

export default Home;
