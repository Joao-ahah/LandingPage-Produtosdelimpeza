import React, { useRef } from "react";
import { motion } from "framer-motion";
import { ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";

import HeroSection from "../components/landing/HeroSection";
import VideoSection from "../components/landing/VideoSection";
import BenefitsSection from "../components/landing/BenefitsSection";
import GallerySection from "../components/landing/GallerySection";
import TestimonialsSection from "../components/landing/TestimonialsSection";
import LeadCaptureSection from "../components/landing/LeadCaptureSection";
import Footer from "../components/landing/Footer";

export default function LandingPage() {
  const leadFormRef = useRef(null);

  const scrollToLeadForm = () => {
    leadFormRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white">
      <HeroSection onCtaClick={scrollToLeadForm} />
      <VideoSection />
      <BenefitsSection />
      <GallerySection />
      <TestimonialsSection />
      
      <div ref={leadFormRef}>
        <LeadCaptureSection />
      </div>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-emerald-600 to-blue-600">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Pronto para Começar?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Adquira agora o eBook completo e comece sua jornada rumo à independência financeira
            </p>
            <Button
              size="lg"
              className="bg-white text-emerald-600 hover:bg-gray-100 px-8 py-6 text-lg rounded-xl shadow-2xl transition-all duration-300 hover:scale-105"
            >
              <ShoppingCart className="w-5 h-5 mr-2" />
              Comprar Agora por R$ 97,00
            </Button>
            <p className="text-white/80 mt-4 text-sm">
              Pagamento seguro via Hotmart • Acesso imediato
            </p>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}