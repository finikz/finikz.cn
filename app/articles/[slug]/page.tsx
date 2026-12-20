import type { Metadata } from "next";
import { articleExcerpt, normalizeCjkBold, pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { articles } from "@/lib/articles";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import { markdownComponents } from "@/components/markdown-components";
import SiteFooter from "@/components/SiteFooter";
import SiteNav from "@/components/SiteNav";
import { articleLocales } from "@/lib/localized-articles";

export function generateStaticParams() { return articles.map((article) => ({ slug: article.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  return article ? pageMetadata({
    locale: "zh",
    path: `/articles/${article.slug}/`,
    title: `${article.title}｜Finikz 张凤鸣`,
    description: articleExcerpt(article.body),
    locales: articleLocales(article.slug),
    type: "article",
    publishedTime: article.date || undefined,
  }) : {};
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article) notFound();
  const chronologicalArticles = [...articles].sort((a, b) => a.date.localeCompare(b.date) || a.title.localeCompare(b.title, "zh-CN"));
  const articleIndex = chronologicalArticles.findIndex((item) => item.slug === article.slug);
  const previousArticle = chronologicalArticles[articleIndex - 1];
  const nextArticle = chronologicalArticles[articleIndex + 1];
  return <main className="article-page" lang="zh-CN">
    <ArticleJsonLd article={article} locale="zh" />
    <SiteNav active="notes" path={`/articles/${article.slug}/`} availableLocales={articleLocales(article.slug)} />
    <article className="article-shell">
      <header className="article-header"><p className="eyebrow"><span /> {article.collection.toUpperCase()}</p><h1>{article.title}</h1>{article.date && <time dateTime={article.date}>{article.date}</time>}{article.sourceUrl && <a className="source-link" href={article.sourceUrl} target="_blank" rel="noreferrer">查看原始发布 ↗</a>}</header>
      <div className="article-body"><ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>{normalizeCjkBold(article.body)}</ReactMarkdown></div>
      <nav className="article-navigation" aria-label="文章导航">
        {previousArticle ? <Link href={`/articles/${previousArticle.slug}`}><span>上一篇</span><strong>{previousArticle.title}</strong></Link> : <span />}
        {nextArticle ? <Link href={`/articles/${nextArticle.slug}`}><span>下一篇</span><strong>{nextArticle.title}</strong></Link> : <span />}
      </nav>
    </article>
    <SiteFooter />
  </main>;
}
