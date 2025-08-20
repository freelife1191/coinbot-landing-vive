import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AnimatedSection } from "@/components/ui/animated-section";
import { AnimatedCounter } from "@/components/ui/animated-counter";

export function FeaturesSection() {
  return (
    <section id="features" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-white font-ria-extrabold">
            랭킹 & 검증
          </h2>
          <p className="text-center text-gray-400 mb-16">
            투명한 성과 지표로 안심하세요
          </p>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-6">
          <AnimatedSection delay={200}>
            <Card className="bg-[#1a1a1a] border-gray-700 hover:border-[#8b5cf6] transition-all duration-300 group">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <CardTitle className="text-lg text-white font-ria-extrabold">
                    모멘텀 마스터
                  </CardTitle>
                  <Badge className="bg-[#8b5cf6] text-white">🏆 1위</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-400">수익률</span>
                    <span className="text-[#8b5cf6] font-bold">
                      +<AnimatedCounter end={25} suffix="%" />
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">MDD</span>
                    <span className="text-red-400">
                      -<AnimatedCounter end={8} suffix="%" />
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">구독자</span>
                    <span className="text-white">
                      <AnimatedCounter end={1240} />명
                    </span>
                  </div>
                </div>
                <div className="flex space-x-2 mt-4">
                  <Badge
                    variant="outline"
                    className="text-xs text-gray-400 border-gray-600"
                  >
                    ✅ 백테스트
                  </Badge>
                  <Badge
                    variant="outline"
                    className="text-xs text-gray-400 border-gray-600"
                  >
                    🔒 실계좌
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </AnimatedSection>

          <AnimatedSection delay={400}>
            <Card className="bg-[#1a1a1a] border-gray-700 hover:border-[#6366f1] transition-all duration-300">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <CardTitle className="text-lg text-white font-ria-extrabold">
                    스윙 프로
                  </CardTitle>
                  <Badge
                    variant="outline"
                    className="text-gray-400 border-gray-600"
                  >
                    🥈 2위
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-400">수익률</span>
                    <span className="text-[#8b5cf6] font-bold">
                      +<AnimatedCounter end={18} suffix="%" />
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">MDD</span>
                    <span className="text-red-400">
                      -<AnimatedCounter end={5} suffix="%" />
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">구독자</span>
                    <span className="text-white">
                      <AnimatedCounter end={892} />명
                    </span>
                  </div>
                </div>
                <div className="flex space-x-2 mt-4">
                  <Badge
                    variant="outline"
                    className="text-xs text-gray-400 border-gray-600"
                  >
                    ✅ 백테스트
                  </Badge>
                  <Badge
                    variant="outline"
                    className="text-xs text-gray-400 border-gray-600"
                  >
                    🔒 실계좌
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </AnimatedSection>

          <AnimatedSection delay={600}>
            <Card className="bg-[#1a1a1a] border-gray-700 hover:border-[#a855f7] transition-all duration-300">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <CardTitle className="text-lg text-white font-ria-extrabold">
                    퀀트 킹
                  </CardTitle>
                  <Badge
                    variant="outline"
                    className="text-gray-400 border-gray-600"
                  >
                    🥉 3위
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-400">수익률</span>
                    <span className="text-[#8b5cf6] font-bold">
                      +<AnimatedCounter end={15} suffix="%" />
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">MDD</span>
                    <span className="text-red-400">
                      -<AnimatedCounter end={3} suffix="%" />
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">구독자</span>
                    <span className="text-white">
                      <AnimatedCounter end={654} />명
                    </span>
                  </div>
                </div>
                <div className="flex space-x-2 mt-4">
                  <Badge
                    variant="outline"
                    className="text-xs text-gray-400 border-gray-600"
                  >
                    ✅ 백테스트
                  </Badge>
                  <Badge
                    variant="outline"
                    className="text-xs text-gray-400 border-gray-600"
                  >
                    🔒 실계좌
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
