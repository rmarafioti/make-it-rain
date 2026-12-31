// Landing page, section 8: three article previews, without images, and a link to all articles. One
// large lightbulb behind the first article's title is the section's only picture.
import Link from "next/link";
import { FaLightbulb } from "react-icons/fa6";

import Section from "@/app/_components/layout/Section";
import Stack from "@/app/_components/layout/Stack";
import { ARTICLES, FEATURED_SLUGS } from "@/app/_data/articles";

import designSystem from "@/app/_styling/design_system.module.css";
import styles from "@/app/_styling/landing_page.module.css";

const FEATURED_ARTICLES = FEATURED_SLUGS.map((featuredSlug) =>
  ARTICLES.find(({ slug }) => slug === featuredSlug),
);

export default function SalesInsights() {
  return (
    <Section id="blog">
      <div className={designSystem.icon_behind}>
        <h2>Enterprise Sales Insights</h2>
        <FaLightbulb aria-hidden="true" />
        <div className={styles.articles}>
          {FEATURED_ARTICLES.map(({ slug, title, description, summary }) => (
            <Stack as="article" key={slug}>
              <h3>
                <Link href={`/blog/${slug}`}>{title}</Link>
              </h3>
              <p>{summary ?? description}</p>
              <p>
                <Link
                  href={`/blog/${slug}`}
                  aria-label={`Read more → ${title}`}
                >
                  Read more →
                </Link>
              </p>
            </Stack>
          ))}
        </div>
      </div>
      <p>
        <Link href="/blog">
          <strong>View All Sales Insights</strong>
        </Link>
      </p>
    </Section>
  );
}
