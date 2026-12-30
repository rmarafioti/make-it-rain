// Design system: a page section. A band across the whole screen, its background alternating down the
// page, with one content width and left edge for all. Its children are stacked with the standard gap.
// `className` is for what one page needs on top of that.
import Stack from "./Stack";

import styles from "@/app/_styling/design_system.module.css";

export default function Section({ className = "", children, ...props }) {
  return (
    <section className={`${styles.section} ${className}`} {...props}>
      <Stack>{children}</Stack>
    </section>
  );
}
