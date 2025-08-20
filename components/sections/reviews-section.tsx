import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { Star } from "lucide-react";
import { AnimatedSection } from "@/components/ui/animated-section";

export function ReviewsSection() {
  return (
    <section className="py-20 px-4 bg-[#111111]">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-white font-ria-extrabold">
            사용자 후기
          </h2>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-8">
          <AnimatedSection delay={200}>
            <Card className="bg-[#1a1a1a] border-gray-700">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 text-yellow-400 fill-current"
                    />
                  ))}
                </div>
                <p className="text-gray-300 mb-4">
                  "정말 간단하게 봇을 만들 수 있어서 놀랐어요. 첫 달부터
                  수익이 나기 시작했습니다!"
                </p>
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-gradient-to-r from-[#6366f1] to-[#8b5cf6] rounded-full flex items-center justify-center mr-3">
                    <span className="text-white font-bold">김</span>
                  </div>
                  <div>
                    <p className="font-semibold text-white">김트레이더</p>
                    <p className="text-sm text-gray-400">개인투자자</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </AnimatedSection>

          <AnimatedSection delay={400}>
            <Card className="bg-[#1a1a1a] border-gray-700">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 text-yellow-400 fill-current"
                    />
                  ))}
                </div>
                <p className="text-gray-300 mb-4">
                  "전략을 공유해서 추가 수익까지 얻을 수 있어서 정말
                  만족합니다. 두 번째 월급이 생겼어요!"
                </p>
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-gradient-to-r from-[#8b5cf6] to-[#6366f1] rounded-full flex items-center justify-center mr-3">
                    <span className="text-white font-bold">이</span>
                  </div>
                  <div>
                    <p className="font-semibold text-white">이혜진</p>
                    <p className="text-sm text-gray-400">전략 크리에이터</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </AnimatedSection>

          <AnimatedSection delay={600}>
            <Card className="bg-[#1a1a1a] border-gray-700">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 text-yellow-400 fill-current"
                    />
                  ))}
                </div>
                <p className="text-gray-300 mb-4">
                  "API 연동이 정말 쉬워서 개발자로서도 만족스럽습니다. 퀀트
                  전략 실험하기 최고예요!"
                </p>
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-gradient-to-r from-[#a855f7] to-[#ec4899] rounded-full flex items-center justify-center mr-3">
                    <span className="text-white font-bold">박</span>
                  </div>
                  <div>
                    <p className="font-semibold text-white">박준호</p>
                    <p className="text-sm text-gray-400">개발자</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
