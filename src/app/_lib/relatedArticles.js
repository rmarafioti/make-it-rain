// The articles suggested at the end of an article: the next ones on the same topic, starting again
// from the topic's newest after its oldest, so each article is suggested about as often as the others.
// An article the text already links to is left out.
import { ARTICLES } from "@/app/_data/articles";

const RELATED_COUNT = 2;

export function relatedArticles(article, text) {
  const sameTopic = ARTICLES.filter(({ topic }) => topic === article.topic);
  const position = sameTopic.indexOf(article);
  return [...sameTopic.slice(position + 1), ...sameTopic.slice(0, position)]
    .filter(({ slug }) => !text.includes(`](/blog/${slug})`))
    .slice(0, RELATED_COUNT);
}
