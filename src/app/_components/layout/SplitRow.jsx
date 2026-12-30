// Design system: two parts side by side, as in Proof. Pass two children: the more
// important one first, since it gets 60% of the width. They line up at the top. Below 950px there
// is no room for both, so the first goes on top.
import styles from "@/app/_styling/design_system.module.css";

export default function SplitRow({ children }) {
  return <div className={styles.split_row}>{children}</div>;
}
