// The picture shown with shared links to the FAQ page.
import { SHARE_IMAGE_SIZE, shareImage } from "@/app/_lib/shareImage";

export const alt = "B2B Sales Coaching FAQ, Mark Phinick, B2B sales coach";
export const size = SHARE_IMAGE_SIZE;
export const contentType = "image/png";

export default function OpengraphImage() {
  return shareImage(["B2B Sales Coaching FAQ"]);
}
