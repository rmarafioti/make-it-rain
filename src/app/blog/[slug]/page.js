// An article's page, one for each article in _data/articles.js, all built ahead at their old
// addresses. Any other address under /blog is "page not found".
import Link from "next/link";

import AboutMark from "@/app/_components/articles/AboutMark";
import ArticleDate from "@/app/_components/articles/ArticleDate";
import BookingButton from "@/app/_components/layout/BookingButton";
import Section from "@/app/_components/layout/Section";
import Stack from "@/app/_components/layout/Stack";
import MarkdownText from "@/app/_components/MarkdownText";
import StructuredData from "@/app/_components/StructuredData";
import { ARTICLES } from "@/app/_data/articles";
import { articleStructuredData } from "@/app/_data/structuredData";
import { readArticleText } from "@/app/_lib/readArticleText";
import { relatedArticles } from "@/app/_lib/relatedArticles";

import designSystem from "@/app/_styling/design_system.module.css";
import styles from "@/app/_styling/articles.module.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return ARTICLES.map(({ slug }) => ({ slug }));
}

async function findArticle(params) {
  const { slug } = await params;
  return ARTICLES.find((article) => article.slug === slug);
}

export async function generateMetadata({ params }) {
  const { slug, seoTitle, description } = await findArticle(params);
  return {
    // The old page's title, word for word: absolute leaves off the layout's site-name suffix.
    title: { absolute: seoTitle },
    description,
    alternates: { canonical: `/blog/${slug}` },
  };
}

export default async function ArticlePage({ params }) {
  const article = await findArticle(params);
  const text = await readArticleText(article.slug);

  return (
    <main id="page">
      <Section>
        <p>
          <Link href="/blog">← All Sales Insights</Link>
        </p>
        <Stack as="article">
          <ArticleDate published={article.published} />
          <h1>{article.title}</h1>
          <MarkdownText text={text} />
        </Stack>
        <div className={styles.ending}>
          <Stack>
            <BookingButton>Bring me the deal that’s not moving</BookingButton>
            <AboutMark />
            <h2>Related articles</h2>
            <ul className={designSystem.plain_list}>
              {relatedArticles(article, text).map(({ slug, title }) => (
                <li key={slug}>
                  <Link href={`/blog/${slug}`}>{title}</Link>
                </li>
              ))}
            </ul>
          </Stack>
        </div>
      </Section>
      <StructuredData data={articleStructuredData(article)} />
    </main>
  );
}
