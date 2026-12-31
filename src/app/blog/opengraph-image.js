// The picture shown with shared links to the Sales Insights page.
import { SHARE_IMAGE_SIZE, shareImage } from "@/app/_lib/shareImage";

export const alt = "Enterprise Sales Insights by Mark Phinick, B2B sales coach";
export const size = SHARE_IMAGE_SIZE;
export const contentType = "image/png";

export default function OpengraphImage() {
  return shareImage(["Enterprise Sales Insights"]);
}
