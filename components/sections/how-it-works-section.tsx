import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { AnimatedSection } from "@/components/ui/animated-section";

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-white font-ria-extrabold">
            How it works
          </h2>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-8">
          <AnimatedSection delay={200}>
            <Card className="bg-[#1a1a1a] border-gray-700 hover:border-[#6366f1] transition-all duration-300 transform hover:scale-105">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-to-r from-[#6366f1] to-[#8b5cf6] rounded-lg flex items-center justify-center mb-4">
                  <span className="text-white font-bold">1</span>
                </div>
                <CardTitle className="text-white font-ria-extrabold">
                  전략 생성
                </CardTitle>
                <CardDescription className="text-gray-400">
                  대화형 가이드로 나만의 매매 전략을 쉽게 만들어보세요
                </CardDescription>
              </CardHeader>
            </Card>
          </AnimatedSection>

          <AnimatedSection delay={400}>
            <Card className="bg-[#1a1a1a] border-gray-700 hover:border-[#8b5cf6] transition-all duration-300 transform hover:scale-105">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-to-r from-[#8b5cf6] to-[#6366f1] rounded-lg flex items-center justify-center mb-4">
                  <span className="text-white font-bold">2</span>
                </div>
                <CardTitle className="text-white font-ria-extrabold">
                  백테스트 확인
                </CardTitle>
                <CardDescription className="text-gray-400">
                  과거 데이터로 전략의 성과를 미리 확인하고 검증하세요
                </CardDescription>
              </CardHeader>
            </Card>
          </AnimatedSection>

          <AnimatedSection delay={600}>
            <Card className="bg-[#1a1a1a] border-gray-700 hover:border-[#6366f1] transition-all duration-300 transform hover:scale-105">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-to-r from-[#6366f1] to-[#8b5cf6] rounded-lg flex items-center justify-center mb-4">
                  <span className="text-white font-bold">3</span>
                </div>
                <CardTitle className="text-white font-ria-extrabold">
                  배포 & 구독
                </CardTitle>
                <CardDescription className="text-gray-400">
                  원클릭으로 봇을 실행하거나 다른 사용자의 전략을 구독하세요
                </CardDescription>
              </CardHeader>
            </Card>
          </AnimatedSection>
        </div>

        <AnimatedSection delay={800}>
          <Card className="mt-12 bg-[#1a1a1a] border-[#6366f1]/30">
            <CardContent className="p-6">
              <p className="text-center text-lg text-white">
                "김트레이더는 단 5분 만에 AI 봇을 생성해 첫 달{" "}
                <span className="text-[#8b5cf6] font-bold">12% 수익</span>을
                경험했습니다."
              </p>
            </CardContent>
          </Card>
        </AnimatedSection>
      </div>
    </section>
  );
}
