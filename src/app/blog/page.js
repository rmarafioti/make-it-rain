// The Sales Insights page: every article, newest first, with buttons to show one topic at a time.
import ArticleList from "@/app/_components/articles/ArticleList";
import { ARTICLES, TOPICS } from "@/app/_data/articles";

export const metadata = {
  // The old page's title and description, word for word: absolute leaves off the layout's site-name
  // suffix.
  title: {
    absolute: "B2B Sales & Enterprise Deal Coaching Insights | Mark Phinick",
  },
  description:
    "Practical guidance for B2B founders and sellers on accelerating deals, preparing for executive meetings, building business cases and equipping champions.",
  alternates: { canonical: "/blog" },
};

export default function SalesInsightsPage() {
  // Only what the list shows is sent to the browser.
  const articles = ARTICLES.map(
    ({ slug, title, published, description, topic }) => ({
      slug,
      title,
      published,
      description,
      topic,
    }),
  );

  return (
    <main id="page">
      <ArticleList articles={articles} topics={TOPICS} />
    </main>
  );
}
