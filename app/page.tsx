"use client";

import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { HeroSection } from "@/components/sections/hero-section";
import { HowItWorksSection } from "@/components/sections/how-it-works-section";
import { ChartSection } from "@/components/sections/chart-section";
import { FeaturesSection } from "@/components/sections/features-section";
import { SecuritySection } from "@/components/sections/security-section";
import { PricingSection } from "@/components/sections/pricing-section";
import { ReviewsSection } from "@/components/sections/reviews-section";
import { FAQSection } from "@/components/sections/faq-section";

export default function CoinbotLanding() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white overflow-x-hidden">
      <Header />
      <HeroSection />
      <HowItWorksSection />
      <ChartSection />
      <FeaturesSection />
      <SecuritySection />
      <PricingSection />
      <ReviewsSection />
      <FAQSection />
      <Footer />
    </div>
  );
}
