"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { TrendingUp, ChevronDown } from "lucide-react";
import { AnimatedSection } from "@/components/ui/animated-section";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { WaitlistDialog } from "@/components/waitlist-dialog";

export function HeroSection() {
  const [scrollY, setScrollY] = useState(0);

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

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 pt-20 pb-8 overflow-hidden">
      <div className="absolute inset-0">
        {/* Base gradient */}
        <div
          className="absolute inset-0 bg-gradient-to-br from-[#6366f1]/10 via-[#8b5cf6]/5 to-[#a855f7]/10"
          style={{ transform: `translateY(${scrollY * 0.3}px)` }}
        />

        {/* Secondary gradient layer */}
        <div
          className="absolute inset-0 bg-gradient-to-tr from-[#ff6b47]/5 via-transparent to-[#6366f1]/8"
          style={{ transform: `translateY(${scrollY * -0.2}px)` }}
        />

        {/* Central glowing orb */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <div className="w-96 h-96 bg-gradient-to-r from-[#6366f1]/20 to-[#8b5cf6]/20 rounded-full blur-3xl animate-pulse" />
          <div
            className="absolute inset-0 w-64 h-64 bg-gradient-to-r from-[#a855f7]/30 to-[#6366f1]/30 rounded-full blur-2xl animate-ping"
            style={{ animationDuration: "4s" }}
          />
        </div>

        {/* Floating crypto elements */}
        <div className="absolute top-32 left-16 bg-[#1a1a1a]/80 backdrop-blur-sm border border-[#6366f1]/20 rounded-lg p-3 animate-float">
          <div className="text-[#6366f1] text-sm font-semibold">BTC</div>
          <div className="text-white text-xs">+12.5%</div>
        </div>

        <div
          className="absolute top-48 right-24 bg-[#1a1a1a]/80 backdrop-blur-sm border border-[#8b5cf6]/20 rounded-lg p-3 animate-float"
          style={{ animationDelay: "1s" }}
        >
          <div className="text-[#8b5cf6] text-sm font-semibold">ETH</div>
          <div className="text-white text-xs">+8.3%</div>
        </div>

        <div
          className="absolute bottom-48 left-24 bg-[#1a1a1a]/80 backdrop-blur-sm border border-[#ff6b47]/20 rounded-lg p-3 animate-float"
          style={{ animationDelay: "2s" }}
        >
          <div className="text-[#ff6b47] text-sm font-semibold">AI Bot</div>
          <div className="text-white text-xs">Active</div>
        </div>

        <div
          className="absolute bottom-32 right-16 bg-[#1a1a1a]/80 backdrop-blur-sm border border-[#2ce3b0]/20 rounded-lg p-3 animate-float"
          style={{ animationDelay: "3s" }}
        >
          <div className="text-[#2ce3b0] text-sm font-semibold">Profit</div>
          <div className="text-white text-xs">+24.7%</div>
        </div>

        {/* Connecting lines */}
        <svg className="absolute inset-0 w-full h-full opacity-20">
          <defs>
            <linearGradient
              id="lineGradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#6366f1" />
              <stop offset="100%" stopColor="#8b5cf6" />
            </linearGradient>
          </defs>
          <path
            d="M 100 200 Q 400 300 700 250"
            stroke="url(#lineGradient)"
            strokeWidth="1"
            fill="none"
            className="animate-pulse"
          />
          <path
            d="M 200 400 Q 500 200 800 350"
            stroke="url(#lineGradient)"
            strokeWidth="1"
            fill="none"
            className="animate-pulse"
            style={{ animationDelay: "2s" }}
          />
        </svg>

        {/* Hero background image with grid pattern overlay */}
        <div className="absolute inset-0">
          {/* Background image */}
          <div
            className="w-full h-full"
            style={{
              backgroundImage: `url('/hero-bg.jpg')`,
              backgroundSize: "cover",
              backgroundPosition: "center center",
              backgroundRepeat: "no-repeat",
              opacity: 0.2,
              transform: `translateY(${scrollY * 0.1}px)`,
            }}
          />
          {/* Dark overlay for better text readability */}
          <div className="absolute inset-0 bg-black/40" />
          {/* Grid pattern overlay */}
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `
                linear-gradient(rgba(99, 102, 241, 0.1) 1px, transparent 1px),
                linear-gradient(90deg, rgba(99, 102, 241, 0.1) 1px, transparent 1px)
              `,
              backgroundSize: "50px 50px",
              opacity: 0.3,
            }}
          />
        </div>
      </div>

      <div className="relative z-10 text-center max-w-4xl mx-auto px-4 sm:px-6">
        <AnimatedSection>
          <div className="mb-6 sm:mb-8">
            <h1 className="text-xl sm:text-2xl md:text-4xl font-bold text-center mb-2 flex items-center justify-center gap-2 sm:gap-3">
              <div className="p-1.5 sm:p-2 bg-gradient-to-r from-[#6366f1] to-[#8b5cf6] rounded-lg">
                <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 text-white" />
              </div>
              <span className="bg-gradient-to-r from-[#6366f1] via-[#8b5cf6] to-[#ff6b47] bg-clip-text text-transparent font-ria-extrabold">
                코인봇 스튜디오
              </span>
            </h1>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={200}>
          <div className="relative">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-bold mb-4 sm:mb-6 text-white relative font-ria-extrabold leading-tight">
              <span className="bg-gradient-to-r from-white via-[#8b5cf6] via-[#ff6b47] to-[#8b5cf6] bg-clip-text text-transparent whitespace-nowrap">
                전략은 AI에게, 실행은 자동으로.
              </span>
            </h2>
            {/* Glowing text effect */}
            <div className="absolute inset-0 text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-bold opacity-20 blur-sm">
              <span className="bg-gradient-to-r from-[#6366f1] to-[#8b5cf6] bg-clip-text text-transparent whitespace-nowrap">
                전략은 AI에게, 실행은 자동으로.
              </span>
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={400}>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-300 mb-6 sm:mb-8 leading-relaxed px-2">
            나만의 AI 코인 매매봇을 만들고, 구독하고, 수익을 공유하는{" "}
            <span className="text-[#ff6b47] font-semibold">
              올인원 플랫폼
            </span>
          </p>
        </AnimatedSection>

        <AnimatedSection delay={600}>
          <div className="relative inline-block">
            <WaitlistDialog>
              <Button
                size="lg"
                className="relative bg-gradient-to-r from-[#ff6b47] to-[#ff5722] hover:from-[#ff5722] hover:to-[#e64a19] text-white text-sm sm:text-base md:text-lg px-6 sm:px-8 md:px-12 py-4 sm:py-5 md:py-6 rounded-full transition-all duration-500 transform hover:scale-110 shadow-2xl hover:shadow-[#ff6b47]/50 border-2 border-[#ff6b47]/50 hover:border-[#ff6b47] overflow-hidden group"
              >
                <span className="relative z-10 flex items-center space-x-2">
                  <span>🚀</span>
                  <span>웨이팅 리스트 등록하기</span>
                </span>
                {/* Button glow effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#ff6b47] to-[#ff5722] opacity-0 group-hover:opacity-20 transition-opacity duration-500 blur-xl" />
              </Button>
            </WaitlistDialog>
            {/* Button outer glow */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#ff6b47]/30 to-[#ff5722]/30 rounded-full blur-xl animate-pulse pointer-events-none" />
          </div>
        </AnimatedSection>

        <AnimatedSection delay={800}>
          <div className="flex justify-center items-center space-x-6 sm:space-x-8 md:space-x-12 mt-12 sm:mt-16">
            <div className="flex items-center space-x-3 text-gray-400 hover:text-white transition-all duration-300 transform hover:scale-110 group">
              <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-full flex items-center justify-center text-black font-bold text-sm sm:text-base md:text-lg shadow-lg group-hover:shadow-yellow-400/50 transition-all duration-300">
                U
              </div>
              <span className="font-semibold text-sm sm:text-base">Upbit</span>
            </div>
            <div className="flex items-center space-x-3 text-gray-400 hover:text-white transition-all duration-300 transform hover:scale-110 group">
              <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-gradient-to-r from-blue-400 to-blue-500 rounded-full flex items-center justify-center text-white font-bold text-sm sm:text-base md:text-lg shadow-lg group-hover:shadow-blue-400/50 transition-all duration-300">
                B
              </div>
              <span className="font-semibold text-sm sm:text-base">Bithumb</span>
            </div>
            <div className="flex items-center space-x-3 text-gray-400 hover:text-white transition-all duration-300 transform hover:scale-110 group">
              <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-gradient-to-r from-green-400 to-green-500 rounded-full flex items-center justify-center text-white font-bold text-sm sm:text-base md:text-lg shadow-lg group-hover:shadow-green-400/50 transition-all duration-300">
                B
              </div>
              <span className="font-semibold text-sm sm:text-base">Bitget</span>
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={1000}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mt-12 sm:mt-16 max-w-3xl mx-auto">
            <div className="bg-gradient-to-br from-[#1a1a1a]/80 to-[#0f0f0f]/80 backdrop-blur-sm border border-[#6366f1]/30 rounded-xl p-6 hover:border-[#6366f1] transition-all duration-300 group">
              <div className="text-3xl font-bold text-[#6366f1] mb-2 group-hover:scale-110 transition-transform duration-300">
                <AnimatedCounter end={1240} />+
              </div>
              <div className="text-gray-400 text-sm">활성 사용자</div>
            </div>
            <div className="bg-gradient-to-br from-[#1a1a1a]/80 to-[#0f0f0f]/80 backdrop-blur-sm border border-[#8b5cf6]/30 rounded-xl p-6 hover:border-[#8b5cf6] transition-all duration-300 group">
              <div className="text-3xl font-bold text-[#8b5cf6] mb-2 group-hover:scale-110 transition-transform duration-300">
                <AnimatedCounter end={25} />%
              </div>
              <div className="text-gray-400 text-sm">평균 수익률</div>
            </div>
            <div className="bg-gradient-to-br from-[#1a1a1a]/80 to-[#0f0f0f]/80 backdrop-blur-sm border border-[#ff6b47]/30 rounded-xl p-6 hover:border-[#ff6b47] transition-all duration-300 group">
              <div className="text-3xl font-bold text-[#ff6b47] mb-2 group-hover:scale-110 transition-transform duration-300">
                <AnimatedCounter end={580} />+
              </div>
              <div className="text-gray-400 text-sm">생성된 전략</div>
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={1200}>
          <p className="text-xs text-gray-600 mt-12">
            가상자산 투자는 원금 손실 가능. 과거 성과는 미래를 보장하지 않음.
          </p>
        </AnimatedSection>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-6 h-6 text-gray-500" />
      </div>
    </section>
  );
}
