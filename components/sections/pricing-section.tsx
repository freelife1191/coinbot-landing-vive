import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";
import { AnimatedSection } from "@/components/ui/animated-section";
import { WaitlistDialog } from "@/components/waitlist-dialog";

export function PricingSection() {
  return (
    <section id="pricing" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-white font-ria-extrabold">
            가격 정책
          </h2>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-8 items-stretch">
          <AnimatedSection delay={200}>
            <Card className="pricing-card-dark h-full flex flex-col">
              <CardHeader>
                <CardTitle className="text-white font-ria-extrabold">
                  Free
                </CardTitle>
                <CardDescription className="text-gray-400">
                  개인 사용자를 위한 기본 플랜
                </CardDescription>
                <div className="text-3xl font-bold text-white">
                  ₩0<span className="text-lg text-gray-400">/월</span>
                </div>
              </CardHeader>
              <CardContent className="flex-1">
                <ul className="space-y-2">
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-[#8b5cf6] mr-2" />
                    <span className="text-gray-300">
                      기본 전략 템플릿 3개
                    </span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-[#8b5cf6] mr-2" />
                    <span className="text-gray-300">월 100회 거래 제한</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-[#8b5cf6] mr-2" />
                    <span className="text-gray-300">커뮤니티 지원</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </AnimatedSection>

          <AnimatedSection delay={400}>
            <Card className="pricing-card-featured relative h-full flex flex-col">
              <Badge className="absolute -top-2 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-[#6366f1] to-[#8b5cf6] text-white">
                인기
              </Badge>
              <CardHeader>
                <CardTitle className="text-white font-ria-extrabold">
                  Pro
                </CardTitle>
                <CardDescription className="text-gray-400">
                  전문 트레이더를 위한 고급 플랜
                </CardDescription>
                <div className="text-3xl font-bold text-white">
                  ₩29,000<span className="text-lg text-gray-400">/월</span>
                </div>
              </CardHeader>
              <CardContent className="flex-1">
                <ul className="space-y-2">
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-[#8b5cf6] mr-2" />
                    <span className="text-gray-300">무제한 전략 생성</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-[#8b5cf6] mr-2" />
                    <span className="text-gray-300">고급 백테스팅</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-[#8b5cf6] mr-2" />
                    <span className="text-gray-300">실시간 알림</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-[#8b5cf6] mr-2" />
                    <span className="text-gray-300">우선 고객지원</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </AnimatedSection>

          <AnimatedSection delay={600}>
            <Card className="pricing-card-dark h-full flex flex-col">
              <CardHeader>
                <CardTitle className="text-white font-ria-extrabold">
                  Premium
                </CardTitle>
                <CardDescription className="text-gray-400">
                  기관 투자자를 위한 프리미엄 플랜
                </CardDescription>
                <div className="text-3xl font-bold text-white">
                  ₩99,000<span className="text-lg text-gray-400">/월</span>
                </div>
              </CardHeader>
              <CardContent className="flex-1">
                <ul className="space-y-2">
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-[#8b5cf6] mr-2" />
                    <span className="text-gray-300">모든 Pro 기능</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-[#8b5cf6] mr-2" />
                    <span className="text-gray-300">API 접근</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-[#8b5cf6] mr-2" />
                    <span className="text-gray-300">전용 계정 매니저</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-[#8b5cf6] mr-2" />
                    <span className="text-gray-300">화이트라벨 솔루션</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </AnimatedSection>
        </div>

        <AnimatedSection delay={800}>
          <div className="text-center mt-12">
            <WaitlistDialog>
              <Button
                size="lg"
                className="bg-[#ff6b47] hover:bg-[#ff5722] text-white text-lg px-8 py-4 rounded-full transition-all duration-300 transform hover:scale-105"
              >
                지금 등록하고 출시 알림 받기
              </Button>
            </WaitlistDialog>
            <p className="text-xs text-gray-600 mt-4">
              가상자산 투자는 원금 손실 가능. 과거 성과는 미래를 보장하지
              않음.
            </p>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
