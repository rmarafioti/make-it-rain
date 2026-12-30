// The Sales Insights page's content: its heading, a button per topic, and the articles on the chosen
// one, each a band across the screen with the backgrounds alternating, as in the sections. Every
// article is in the page as it is built, so search engines see all of them. A Client Component for
// the chosen topic: it gets what the list shows, never the articles' full texts.
"use client";

import { useState } from "react";
import Link from "next/link";
import { FaLightbulb } from "react-icons/fa6";

import Section from "@/app/_components/layout/Section";
import Stack from "@/app/_components/layout/Stack";
import ArticleDate from "./ArticleDate";

import designSystem from "@/app/_styling/design_system.module.css";
import styles from "@/app/_styling/articles.module.css";

const ALL = "All";

export default function ArticleList({ articles, topics }) {
  const [currentTopic, setCurrentTopic] = useState(ALL);

  const shownArticles = articles.filter(
    ({ topic }) => currentTopic === ALL || topic === currentTopic,
  );

  return (
    <>
      <Section className={styles.list_head}>
        <div className={designSystem.icon_behind}>
          <h1>Enterprise Sales Insights</h1>
          <FaLightbulb aria-hidden="true" />
          <div className={styles.filters} role="group" aria-label="Topics">
            {[ALL, ...topics].map((topic) => (
              <button
                key={topic}
                type="button"
                className={`${designSystem.button} ${designSystem.button_secondary} ${designSystem.button_compact} ${styles.filter}`}
                aria-pressed={topic === currentTopic}
                onClick={() => setCurrentTopic(topic)}
              >
                {topic}
              </button>
            ))}
          </div>
          {/* Screen readers announce the new number when the topic changes. */}
          <p role="status">{shownArticles.length} articles</p>
        </div>
      </Section>
      <div className={styles.list}>
        {shownArticles.map(({ slug, title, published, description }) => (
          <article key={slug} className={styles.row}>
            <Stack>
              <ArticleDate published={published} />
              <h2 className={designSystem.subheader}>
                <Link href={`/blog/${slug}`}>{title}</Link>
              </h2>
              <p>{description}</p>
              <p>
                <Link
                  href={`/blog/${slug}`}
                  aria-label={`Read more → ${title}`}
                >
                  Read more →
                </Link>
              </p>
            </Stack>
          </article>
        ))}
      </div>
    </>
  );
}
