"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useNotionForm } from "@/hooks/use-notion-form";
import { useAnalytics } from "@/hooks/use-analytics";
import { toast } from "@/hooks/use-toast";

interface WaitlistDialogProps {
  children: React.ReactNode;
  plan?: string;
}

export function WaitlistDialog({
  children,
  plan = "Free",
}: WaitlistDialogProps) {
  const [open, setOpen] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    plan: plan,
  });

  const { submitForm, isLoading, error } = useNotionForm();
  const { trackWaitlistSignup } = useAnalytics();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim()) {
      toast({
        title: "입력 오류",
        description: "이름과 이메일을 모두 입력해주세요.",
        variant: "destructive",
      });
      return;
    }

    // 즉시 성공 피드백 제공 (낙관적 업데이트)
    trackWaitlistSignup(formData.plan);
    setOpen(false);
    setShowSuccess(true);
    setFormData({ name: "", email: "", message: "", plan });

    // 백그라운드에서 Notion API 호출
    submitForm(formData).then((result) => {
      if (!result.success) {
        // 백그라운드 에러 시 사용자에게 알림
        toast({
          title: "등록 처리 중 오류",
          description: "등록은 완료되었지만, 서버 처리 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.",
          variant: "destructive",
        });
        console.error("Notion API Error:", result.message);
      }
    }).catch((error) => {
      console.error("Unexpected error:", error);
    });
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[425px] bg-[#1a1a1a] border-gray-700">
        <DialogHeader>
          <DialogTitle className="text-white font-ria-extrabold text-xl">
            🚀 웨이팅 리스트 등록
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-gray-300">
              이름 *
            </Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => handleInputChange("name", e.target.value)}
              placeholder="홍길동"
              className="bg-[#0f0f0f] border-gray-600 text-white placeholder:text-gray-500"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email" className="text-gray-300">
              이메일 *
            </Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => handleInputChange("email", e.target.value)}
              placeholder="example@email.com"
              className="bg-[#0f0f0f] border-gray-600 text-white placeholder:text-gray-500"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="plan" className="text-gray-300">
              관심 플랜
            </Label>
            <Select
              value={formData.plan}
              onValueChange={(value) => handleInputChange("plan", value)}
            >
              <SelectTrigger className="bg-[#0f0f0f] border-gray-600 text-white">
                <SelectValue placeholder="플랜을 선택하세요" />
              </SelectTrigger>
              <SelectContent className="bg-[#1a1a1a] border-gray-600">
                <SelectItem
                  value="Free"
                  className="text-white hover:bg-gray-700"
                >
                  Free
                </SelectItem>
                <SelectItem
                  value="Pro"
                  className="text-white hover:bg-gray-700"
                >
                  Pro
                </SelectItem>
                <SelectItem
                  value="Premium"
                  className="text-white hover:bg-gray-700"
                >
                  Premium
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="message" className="text-gray-300">
              문의내용 (선택사항)
            </Label>
            <Textarea
              id="message"
              value={formData.message}
              onChange={(e) => handleInputChange("message", e.target.value)}
              placeholder="추가로 궁금한 점이나 요청사항이 있으시면 작성해주세요."
              className="bg-[#0f0f0f] border-gray-600 text-white placeholder:text-gray-500 min-h-[100px]"
            />
          </div>

          {error && (
            <div className="text-red-400 text-sm bg-red-900/20 border border-red-800 rounded-md p-3">
              {error}
            </div>
          )}

          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
              className="flex-1 bg-transparent border-gray-600 text-gray-300 hover:bg-gray-700"
            >
              취소
            </Button>
            <Button
              type="submit"
              disabled={isLoading}
              className="flex-1 bg-gradient-to-r from-[#ff6b47] to-[#ff5722] hover:from-[#ff5722] hover:to-[#e64a19] text-white transition-all duration-200"
            >
              {isLoading ? "처리 중..." : "등록하기"}
            </Button>
          </div>
        </form>
      </DialogContent>

      {/* Success Dialog */}
      <Dialog open={showSuccess} onOpenChange={setShowSuccess}>
        <DialogContent className="sm:max-w-[425px] bg-[#1a1a1a] border-gray-700 text-center animate-in fade-in-0 zoom-in-95 duration-200">
          <DialogHeader>
            <DialogTitle className="text-white font-ria-extrabold text-xl flex items-center justify-center gap-2">
              🎉 웨이팅 리스트 등록 완료!
            </DialogTitle>
          </DialogHeader>
          
          <div className="py-6">
            <div className="mb-6">
              <div className="w-16 h-16 bg-gradient-to-r from-green-400 to-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <p className="text-gray-300 text-lg mb-2">
                출시되면 가장 먼저 알려드릴게요!
              </p>
              <p className="text-gray-400 text-sm">
                이메일로 업데이트 소식을 받아보세요.
              </p>
            </div>
            
            <Button
              onClick={() => setShowSuccess(false)}
              className="w-full bg-gradient-to-r from-[#ff6b47] to-[#ff5722] hover:from-[#ff5722] hover:to-[#e64a19] text-white"
            >
              확인
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </Dialog>
  );
}
