// The related articles at the end of each article.
import { describe, expect, it } from "vitest";

import { ARTICLES } from "@/app/_data/articles";
import { relatedArticles } from "./relatedArticles";

describe("relatedArticles", () => {
  it("suggests two other articles on the same topic, for every article", () => {
    for (const article of ARTICLES) {
      const related = relatedArticles(article, "");

      expect(related).toHaveLength(2);
      expect(related).not.toContain(article);
      expect(related.every(({ topic }) => topic === article.topic)).toBe(true);
    }
  });

  it("leaves out an article the text already links to", () => {
    const [article] = ARTICLES;
    const [linked] = relatedArticles(article, "");

    const related = relatedArticles(article, `[Read it](/blog/${linked.slug})`);

    expect(related).not.toContain(linked);
  });
});
