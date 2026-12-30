// Landing page, section 2: the win rate as its heading and Mark's experience, beside the client
// logos.
import Image from "next/image";

import Section from "@/app/_components/layout/Section";
import SplitRow from "@/app/_components/layout/SplitRow";
import Stack from "@/app/_components/layout/Stack";
import { CLIENT_LOGOS } from "@/app/_data/photos";

import styles from "@/app/_styling/landing_page.module.css";

// The logos' shapes differ, so each is shown at about the same area (in square pixels), not the same
// width, within the widest and tallest that fit the grid.
const LOGO_AREA = 5200;
const LOGO_MAX_WIDTH = 144;
const LOGO_MAX_HEIGHT = 64;

function getShownSize({ width, height }) {
  const scale = Math.min(
    Math.sqrt(LOGO_AREA / (width * height)),
    LOGO_MAX_WIDTH / width,
    LOGO_MAX_HEIGHT / height,
  );
  return {
    width: Math.round(width * scale),
    height: Math.round(height * scale),
  };
}

export default function Proof() {
  return (
    <Section>
      <SplitRow>
        <Stack>
          <h2>
            One client recently reported a 70% win rate on deals I was involved
            in, compared with their overall close rate of 40%.
          </h2>
          <p>
            After 40+ years in enterprise software sales, including leading
            global teams at IBM and HCL, I&apos;ve learned that experienced
            coaching and a second set of eyes can make the difference between a
            great quarter and a disappointing one. Here are some companies I
            have worked with:
          </p>
        </Stack>
        <ul className={styles.logos}>
          {CLIENT_LOGOS.map((logo) => (
            <li key={logo.src} className={styles.logo}>
              <Image
                src={logo.src}
                alt={logo.alt}
                {...getShownSize(logo)}
                className={styles.logo_image}
              />
            </li>
          ))}
        </ul>
      </SplitRow>
    </Section>
  );
}
