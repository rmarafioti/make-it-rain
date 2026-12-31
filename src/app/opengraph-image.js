// The picture shown with shared links to the landing page, and to any page without its own.
import { SHARE_IMAGE_SIZE, shareImage } from "@/app/_lib/shareImage";

export const alt =
  "Mark Phinick, B2B sales coach: Get B2B buyers’ attention. Keep deals moving. Turn interest into revenue.";
export const size = SHARE_IMAGE_SIZE;
export const contentType = "image/png";

export default function OpengraphImage() {
  return shareImage(
    [
      "Get B2B buyers’ attention.",
      "Keep deals moving.",
      "Turn interest into revenue.",
    ],
    { isLastUnderlined: true },
  );
}
