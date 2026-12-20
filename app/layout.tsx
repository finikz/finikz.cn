import type { Metadata } from "next";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import { LanguagePreference } from "@/components/LanguagePreference";
import { languageRedirectScript } from "@/lib/language-redirect";
import "./globals.css";
import "./editorial.css";
import "./work-link.css";
import "./consulting.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://finikz.cn"),
  title: "Finikz｜非你可思",
  description: "张凤鸣 Finikz：“智神AI”联合创办人，帮企业建立 AI Native 的战略顾问、跨文化内容创作者。",
  alternates: { types: { "application/rss+xml": "/rss.xml" } },
  openGraph: {
    type: "website",
    siteName: "Finikz 张凤鸣",
    locale: "zh_CN",
    title: "Finikz｜AI Native 与营销战略",
    description: "帮企业建立 AI Native 的战略顾问、跨文化内容创作者。",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Finikz" }],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="zh-CN"><head><meta name="msvalidate.01" content="F2C3EDFF20825B09575A38BC980EDD24" /><meta name="baidu-site-verification" content="codeva-Wkb2lrkP41" /><link rel="ai-catalog" href="/.well-known/ai-catalog.json" /><link rel="alternate" type="text/plain" href="/llms.txt" title="LLM Index" /><script dangerouslySetInnerHTML={{ __html: languageRedirectScript }} /></head><body>{children}<LanguagePreference /><GoogleAnalytics /></body></html>;
}
