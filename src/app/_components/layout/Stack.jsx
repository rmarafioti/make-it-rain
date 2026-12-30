// Design system: a group inside a section, its children stacked flush left with the standard gap.
// `as` picks the element (figure, article) when a div isn't the right one.
import styles from "@/app/_styling/design_system.module.css";

export default function Stack({ as: Tag = "div", children, ...props }) {
  return (
    <Tag className={styles.stack} {...props}>
      {children}
    </Tag>
  );
}
