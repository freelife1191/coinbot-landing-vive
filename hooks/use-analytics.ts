'use client';

import { useCallback } from 'react';

interface AnalyticsEvent {
  action: string;
  category: string;
  label?: string;
  value?: number;
}

export function useAnalytics() {
  const trackEvent = useCallback((event: AnalyticsEvent) => {
    // Vercel Analytics
    if (typeof window !== 'undefined' && window.va) {
      window.va('event', {
        name: event.action,
        data: {
          category: event.category,
          label: event.label,
          value: event.value,
        },
      });
    }
  }, []);

  const trackPageView = useCallback((url: string) => {
    // Vercel Analytics는 자동으로 페이지 뷰를 추적합니다
    console.log('Page view tracked:', url);
  }, []);

  const trackWaitlistSignup = useCallback((plan: string) => {
    trackEvent({
      action: 'waitlist_signup',
      category: 'engagement',
      label: plan,
    });
  }, [trackEvent]);

  const trackButtonClick = useCallback((buttonName: string) => {
    trackEvent({
      action: 'button_click',
      category: 'engagement',
      label: buttonName,
    });
  }, [trackEvent]);

  const trackScroll = useCallback((section: string) => {
    trackEvent({
      action: 'scroll_to_section',
      category: 'engagement',
      label: section,
    });
  }, [trackEvent]);

  return {
    trackEvent,
    trackPageView,
    trackWaitlistSignup,
    trackButtonClick,
    trackScroll,
  };
}

// TypeScript declarations
declare global {
  interface Window {
    va?: (command: string, options?: any) => void;
  }
}
