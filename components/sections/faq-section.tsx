import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { AnimatedSection } from "@/components/ui/animated-section";

export function FAQSection() {
  return (
    <section id="faq" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <AnimatedSection>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-white font-ria-extrabold">
            자주 묻는 질문
          </h2>
        </AnimatedSection>

        <AnimatedSection delay={200}>
          <Accordion type="single" collapsible className="space-y-4">
            <AccordionItem
              value="item-1"
              className="bg-[#1a1a1a] border-gray-700 rounded-lg px-6"
            >
              <AccordionTrigger className="text-left text-white">
                수수료는 어떻게 되나요?
              </AccordionTrigger>
              <AccordionContent className="text-gray-400">
                플랫폼 이용료 외에 별도의 거래 수수료는 없습니다. 거래소
                수수료만 적용됩니다.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem
              value="item-2"
              className="bg-[#1a1a1a] border-gray-700 rounded-lg px-6"
            >
              <AccordionTrigger className="text-left text-white">
                환불 정책은 어떻게 되나요?
              </AccordionTrigger>
              <AccordionContent className="text-gray-400">
                구독 후 7일 이내 100% 환불 가능하며, 이후에는 사용 기간에 따라
                부분 환불됩니다.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem
              value="item-3"
              className="bg-[#1a1a1a] border-gray-700 rounded-lg px-6"
            >
              <AccordionTrigger className="text-left text-white">
                보안은 안전한가요?
              </AccordionTrigger>
              <AccordionContent className="text-gray-400">
                모든 API 키는 AES-256 암호화로 보호되며, 출금 권한은 절대
                요구하지 않습니다.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem
              value="item-4"
              className="bg-[#1a1a1a] border-gray-700 rounded-lg px-6"
            >
              <AccordionTrigger className="text-left text-white">
                전략은 어떻게 업데이트되나요?
              </AccordionTrigger>
              <AccordionContent className="text-gray-400">
                AI가 시장 상황을 분석하여 자동으로 전략을 최적화하며, 수동
                조정도 가능합니다.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </AnimatedSection>
      </div>
    </section>
  );
}
