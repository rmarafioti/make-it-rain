// The article list and its text files, which are edited by hand: a wrong slug, topic or order would
// break a page, a filter or an old address without any error.
import { readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

import { ARTICLES, FEATURED_SLUGS, TOPICS } from "./articles";

const TEXTS_FOLDER = fileURLToPath(new URL("./articles", import.meta.url));

describe("ARTICLES", () => {
  it("has the old site's 25 articles, each with its own address", () => {
    const slugs = new Set(ARTICLES.map(({ slug }) => slug));

    expect(slugs.size).toBe(25);
    expect(ARTICLES).toHaveLength(25);
  });

  it("is in order, newest first", () => {
    const dates = ARTICLES.map(({ published }) => published);

    expect(dates).toEqual(dates.toSorted().reverse());
  });

  it("has one text file for each article, and no others", () => {
    const files = readdirSync(TEXTS_FOLDER);

    expect(files.toSorted()).toEqual(
      ARTICLES.map(({ slug }) => `${slug}.md`).toSorted(),
    );
  });

  it("gives every article one of the topics, and every topic an article", () => {
    const usedTopics = new Set(ARTICLES.map(({ topic }) => topic));

    expect([...usedTopics].toSorted()).toEqual(TOPICS.toSorted());
  });

  it("includes the articles featured on the landing page", () => {
    const slugs = ARTICLES.map(({ slug }) => slug);

    expect(slugs).toEqual(expect.arrayContaining(FEATURED_SLUGS));
  });
});
