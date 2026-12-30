// /robots.txt: every page is open to search engines and AI tools, and the sitemap's address.
import { SITE_URL } from "@/app/_data/site";

export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
