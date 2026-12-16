import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PersonJsonLd } from "@/components/StructuredData";
import { AboutPageContent } from "./about/page";

export const metadata: Metadata = pageMetadata({
  locale: "zh",
  path: "/",
  title: "张凤鸣 Finikz｜AI Native 与品牌出海",
  description: "智神 AI 合伙人、Superprof 中国区负责人、上海西岸美术馆翻译顾问。了解我的企业 AI 项目、品牌出海经验与中英法译作。",
});

export default function Home() {
  return (
    <>
      <PersonJsonLd locale="zh" />
      <AboutPageContent path="/" />
    </>
  );
}
