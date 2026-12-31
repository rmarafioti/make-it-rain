// Design system: a page section. A band across the whole screen, its background alternating down the
// page, with one content width and left edge for all. Its children are stacked with the standard gap.
// `isContinued` puts it on the same background as the section above, with only that one's space between them:
// it is a div then, so the alternating bands don't count it. `className` is for what one page needs on top of that.
import Stack from "./Stack";

import styles from "@/app/_styling/design_system.module.css";

export default function Section({
  className = "",
  isContinued = false,
  children,
  ...props
}) {
  const Tag = isContinued ? "div" : "section";
  return (
    <Tag
      className={`${styles.section} ${isContinued ? styles.continued : ""} ${className}`}
      {...props}
    >
      <Stack>{children}</Stack>
    </Tag>
  );
}
