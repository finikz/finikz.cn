import type { Metadata } from "next";
import Link from "next/link";
import SiteFooter from "@/components/SiteFooter";
import SiteNav from "@/components/SiteNav";

export const metadata: Metadata = {
  title: "页面未找到｜Finikz",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main className="legal-page" lang="zh-CN">
      <SiteNav path="/" />
      <article className="legal-content">
        <header><p className="eyebrow">404 · PAGE NOT FOUND</p><h1>这一页不存在</h1><p>链接可能已经失效，或者文章换了地址。This page could not be found.</p></header>
        <nav aria-label="站点导航">
          <ul>
            <li><Link href="/">回到首页 ↗</Link></li>
            <li><Link href="/articles/">看看全部文章 ↗</Link></li>
            <li><Link href="/works/">查看翻译作品 ↗</Link></li>
            <li><Link href="/projects/">查看项目与合作 ↗</Link></li>
            <li><Link href="/en/">English ↗</Link></li>
            <li><Link href="/fr/">Français ↗</Link></li>
            <li><a href="https://finikz.com/">非你可思公司网站 ↗</a></li>
          </ul>
        </nav>
      </article>
      <SiteFooter />
    </main>
  );
}
