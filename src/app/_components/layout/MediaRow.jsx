// Design system: an image beside its copy, as in the hero. The copy is a stack, centered on the
// image's height. Below 950px there is no room for both, so the image goes on top.
// `imageOnRight` puts it at the right instead of the left. `headingFirst` puts the copy's first
// line, its heading, above the image there. `imageClassName` is for
// what one image needs on top of that, and `picture` is an element shown in place of the image.
import Image from "next/image";

import Stack from "./Stack";

import styles from "@/app/_styling/design_system.module.css";

// How wide the image is shown, unless `imageWidth` says otherwise: the widest that leaves the hero's
// headline whole beside it.
const IMAGE_WIDTH = 304;

export default function MediaRow({
  image,
  picture,
  imageWidth = IMAGE_WIDTH,
  imageClassName = "",
  imageOnRight = false,
  headingFirst = false,
  children,
}) {
  return (
    <div
      className={`${styles.media_row} ${imageOnRight ? styles.image_right : ""} ${headingFirst ? styles.heading_first : ""}`}
    >
      {picture ?? (
        <Image
          src={image.src}
          alt={image.alt}
          width={imageWidth}
          height={Math.round((imageWidth * image.height) / image.width)}
          className={`${styles.image} ${imageClassName}`}
        />
      )}
      <Stack>{children}</Stack>
    </div>
  );
}
