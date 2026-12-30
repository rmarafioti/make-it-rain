// The site's logo, a raindrop over three rising bars, in the navbar. icon.svg is the same
// drawing for the browser tab. The link around it carries the site's name.
import { LOGO_BARS, LOGO_DROP } from "@/app/_data/logoPaths";

import styles from "@/app/_styling/navbar.module.css";

export default function Logo() {
  return (
    <svg viewBox="4 9 56 51" aria-hidden="true" className={styles.logo}>
      <path className={styles.logo_bars} d={LOGO_BARS.join("")} />
      <path className={styles.logo_drop} d={LOGO_DROP} />
    </svg>
  );
}
