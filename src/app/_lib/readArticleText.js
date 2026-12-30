// An article's full text, as Markdown, from _data/articles/. Server-only: it is read when the site is
// built, so a visitor only ever downloads the article they open.
import "server-only";
import { readFile } from "node:fs/promises";
import path from "node:path";

export function readArticleText(slug) {
  return readFile(
    path.join(process.cwd(), "src/app/_data/articles", `${slug}.md`),
    "utf8",
  );
}
