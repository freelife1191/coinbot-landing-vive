"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { TrendingUp, Menu, X } from "lucide-react";
import { WaitlistDialog } from "@/components/waitlist-dialog";
import { useAnalytics } from "@/hooks/use-analytics";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const { trackScroll } = useAnalytics();

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          setScrollY(window.scrollY);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // 헤더 배경 투명도 계산 (0-100px 스크롤에서 0-95% 불투명도)
  const headerOpacity = Math.min((scrollY / 100) * 95, 95);
  const headerBackground = `rgba(10, 10, 10, ${headerOpacity / 100})`;

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
    trackScroll(sectionId);
    setIsMenuOpen(false);
  };

  return (
    <nav
      className="fixed top-0 w-full z-50 header-backdrop border-b border-gray-800/50 header-background-transition"
      style={{ backgroundColor: headerBackground }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-14 sm:h-16">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-[#6366f1] to-[#8b5cf6] rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg sm:text-xl font-bold text-white font-ria-extrabold">
              코인봇 스튜디오
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection("how-it-works")}
              className="text-gray-300 hover:text-white transition-colors"
            >
              How it works
            </button>
            <button
              onClick={() => scrollToSection("features")}
              className="text-gray-300 hover:text-white transition-colors"
            >
              Features
            </button>
            <button
              onClick={() => scrollToSection("pricing")}
              className="text-gray-300 hover:text-white transition-colors"
            >
              Pricing
            </button>
            <button
              onClick={() => scrollToSection("faq")}
              className="text-gray-300 hover:text-white transition-colors"
            >
              FAQ
            </button>
            <WaitlistDialog>
              <Button className="bg-[#ff6b47] hover:bg-[#ff5722] text-white transition-all duration-300">
                🚀 웨이팅 리스트 등록
              </Button>
            </WaitlistDialog>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div
          className="md:hidden border-t border-gray-800/50 header-background-transition"
          style={{ backgroundColor: headerBackground }}
        >
          <div className="px-4 py-3 space-y-3">
            <button
              onClick={() => scrollToSection("how-it-works")}
              className="block text-gray-300 hover:text-white transition-colors"
            >
              How it works
            </button>
            <button
              onClick={() => scrollToSection("features")}
              className="block text-gray-300 hover:text-white transition-colors"
            >
              Features
            </button>
            <button
              onClick={() => scrollToSection("pricing")}
              className="block text-gray-300 hover:text-white transition-colors"
            >
              Pricing
            </button>
            <button
              onClick={() => scrollToSection("faq")}
              className="block text-gray-300 hover:text-white transition-colors"
            >
              FAQ
            </button>
            <WaitlistDialog>
              <Button className="w-full bg-[#ff6b47] hover:bg-[#ff5722] text-white transition-all duration-300">
                🚀 웨이팅 리스트 등록
              </Button>
            </WaitlistDialog>
          </div>
        </div>
      )}
    </nav>
  );
}
