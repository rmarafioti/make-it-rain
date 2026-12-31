// The picture shown with shared links to an article: its title, one picture for each article.
import { ARTICLES } from "@/app/_data/articles";
import { SHARE_IMAGE_SIZE, shareImage } from "@/app/_lib/shareImage";

export const alt = "An article by Mark Phinick, B2B sales coach";
export const size = SHARE_IMAGE_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return ARTICLES.map(({ slug }) => ({ slug }));
}

export default async function OpengraphImage({ params }) {
  const { slug } = await params;
  const { title } = ARTICLES.find((article) => article.slug === slug);
  return shareImage([title]);
}
