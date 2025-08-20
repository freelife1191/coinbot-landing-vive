import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { Shield, Zap, Users } from "lucide-react";
import { AnimatedSection } from "@/components/ui/animated-section";

export function SecuritySection() {
  return (
    <section className="py-20 px-4 bg-[#111111]">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-white font-ria-extrabold">
            보안 & 연동
          </h2>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <AnimatedSection delay={200}>
            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <Shield className="w-8 h-8 text-[#8b5cf6]" />
                <div>
                  <h3 className="text-xl font-semibold text-white font-ria-extrabold">
                    암호화 보안
                  </h3>
                  <p className="text-gray-400">
                    모든 API 키는 AES-256으로 암호화되어 안전하게 보관됩니다
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <Zap className="w-8 h-8 text-[#6366f1]" />
                <div>
                  <h3 className="text-xl font-semibold text-white font-ria-extrabold">
                    원클릭 연동
                  </h3>
                  <p className="text-gray-400">
                    복잡한 설정 없이 간단하게 거래소와 연결하세요
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <Users className="w-8 h-8 text-[#a855f7]" />
                <div>
                  <h3 className="text-xl font-semibold text-white font-ria-extrabold">
                    권한 관리
                  </h3>
                  <p className="text-gray-400">
                    세밀한 권한 설정으로 안전한 자동매매를 경험하세요
                  </p>
                </div>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={400}>
            <div className="grid grid-cols-2 gap-4">
              <Card className="security-card-yellow hover:scale-105 transition-transform duration-300">
                <CardContent className="p-4 text-center">
                  <div className="w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center mx-auto mb-2">
                    <span className="text-black font-bold">U</span>
                  </div>
                  <p className="font-semibold text-white">Upbit</p>
                </CardContent>
              </Card>
              <Card className="security-card-blue hover:scale-105 transition-transform duration-300">
                <CardContent className="p-4 text-center">
                  <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-2">
                    <span className="text-white font-bold">B</span>
                  </div>
                  <p className="font-semibold text-white">Bithumb</p>
                </CardContent>
              </Card>
              <Card className="security-card-green hover:scale-105 transition-transform duration-300">
                <CardContent className="p-4 text-center">
                  <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-2">
                    <span className="text-white font-bold">B</span>
                  </div>
                  <p className="font-semibold text-white">Bitget</p>
                </CardContent>
              </Card>
              <Card className="security-card-purple hover:scale-105 transition-transform duration-300">
                <CardContent className="p-4 text-center">
                  <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-2">
                    <span className="text-white font-bold">+</span>
                  </div>
                  <p className="font-semibold text-white">더 많은 거래소</p>
                </CardContent>
              </Card>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
