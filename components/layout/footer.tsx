import { TrendingUp } from "lucide-react";
import { AnimatedSection } from "@/components/ui/animated-section";

export function Footer() {
  return (
    <footer className="py-12 px-4 bg-[#111111] border-t border-gray-800">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection>
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-r from-[#6366f1] to-[#8b5cf6] rounded-lg flex items-center justify-center">
                <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white font-ria-extrabold">
                코인봇 스튜디오
              </span>
            </div>

            <div className="flex space-x-6 text-sm text-gray-400">
              <a href="#" className="hover:text-white transition-colors">
                이용약관
              </a>
              <a href="#" className="hover:text-white transition-colors">
                개인정보
              </a>
              <a href="#" className="hover:text-white transition-colors">
                블로그
              </a>
              <a href="#" className="hover:text-white transition-colors">
                커뮤니티
              </a>
            </div>
          </div>

          <div className="text-center mt-8 text-gray-500 text-sm">
            © 2024 코인봇 스튜디오. All rights reserved.
          </div>
        </AnimatedSection>
      </div>
    </footer>
  );
}
