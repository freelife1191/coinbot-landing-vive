import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "코인봇 스튜디오 - AI 코인 매매봇 플랫폼",
    template: "%s | 코인봇 스튜디오",
  },
  description:
    "나만의 AI 코인 매매봇을 만들고, 구독하고, 수익을 공유하는 올인원 플랫폼. 전략은 AI에게, 실행은 자동으로.",
  keywords: [
    "코인봇",
    "AI 트레이딩",
    "암호화폐 자동매매",
    "비트코인 봇",
    "업비트 봇",
    "빗썸 봇",
    "퀀트 트레이딩",
    "암호화폐 투자",
    "자동매매 시스템",
    "AI 투자",
  ],
  authors: [{ name: "코인봇 스튜디오" }],
  creator: "코인봇 스튜디오",
  publisher: "코인봇 스튜디오",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://coinbot-landing.vercel.app"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: "https://coinbot-landing.vercel.app",
    siteName: "코인봇 스튜디오",
    title: "코인봇 스튜디오 - AI 코인 매매봇 플랫폼",
    description:
      "나만의 AI 코인 매매봇을 만들고, 구독하고, 수익을 공유하는 올인원 플랫폼",
    images: [
      {
        url: "https://coinbot-landing.vercel.app/opengraph-image",
        width: 1200,
        height: 630,
        alt: "코인봇 스튜디오 - AI 코인 매매봇 플랫폼",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "코인봇 스튜디오 - AI 코인 매매봇 플랫폼",
    description:
      "나만의 AI 코인 매매봇을 만들고, 구독하고, 수익을 공유하는 올인원 플랫폼",
    images: ["https://coinbot-landing.vercel.app/twitter-image"],
    creator: "@coinbot_studio",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
    yandex: "your-yandex-verification-code",
    yahoo: "your-yahoo-verification-code",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <head>
        <style>{`
html {
  font-family: ${GeistSans.style.fontFamily};
  --font-sans: ${GeistSans.variable};
  --font-mono: ${GeistMono.variable};
}
        `}</style>
      </head>
      <body>
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
