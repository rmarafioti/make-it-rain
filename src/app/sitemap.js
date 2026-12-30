// /sitemap.xml: every real page of the site and nothing else. The articles come from
// their data file, with their dates. Any other new page is added to PATHS.
import { ARTICLES } from "@/app/_data/articles";
import { FAQ_PATH } from "@/app/_data/links";
import { SITE_URL } from "@/app/_data/site";

const PATHS = ["/", "/blog", FAQ_PATH];

export default function sitemap() {
  return [
    ...PATHS.map((path) => ({ url: `${SITE_URL}${path}` })),
    ...ARTICLES.map(({ slug, published }) => ({
      url: `${SITE_URL}/blog/${slug}`,
      lastModified: published,
    })),
  ];
}
