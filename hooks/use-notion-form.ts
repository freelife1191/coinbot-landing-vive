import { useState } from "react";

interface FormData {
  name: string;
  email: string;
  message?: string;
  plan?: string;
}

interface UseNotionFormReturn {
  submitForm: (
    data: FormData
  ) => Promise<{ success: boolean; message: string }>;
  isLoading: boolean;
  error: string | null;
}

export function useNotionForm(): UseNotionFormReturn {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submitForm = async (
    data: FormData
  ): Promise<{ success: boolean; message: string }> => {
    setIsLoading(true);
    setError(null);

    try {
      // API 호출에 타임아웃 설정 (3초)
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 3000);

      const response = await fetch("/api/notion", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "폼 제출 중 오류가 발생했습니다.");
      }

      return {
        success: true,
        message: result.message || "성공적으로 등록되었습니다!",
      };
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "알 수 없는 오류가 발생했습니다.";
      setError(errorMessage);

      return {
        success: false,
        message: errorMessage,
      };
    } finally {
      setIsLoading(false);
    }
  };

  return {
    submitForm,
    isLoading,
    error,
  };
}
