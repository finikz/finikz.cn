import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import EnglishAboutPage from "@/components/EnglishAboutPage";
import { PersonJsonLd } from "@/components/StructuredData";

export const metadata: Metadata = pageMetadata({
  locale: "en",
  path: "/",
  title: "About Zhang Fengming | AI-Native & Marketing Strategy",
  description: "About Zhang Fengming (Finikz): AI-native and marketing strategy consultant, translator and cross-cultural content creator.",
});

export default function EnglishAboutRoute() {
  return (
    <>
      <PersonJsonLd locale="en" path="/about/" />
      <EnglishAboutPage path="/about/" />
    </>
  );
}
