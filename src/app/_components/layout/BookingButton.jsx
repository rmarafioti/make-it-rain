// Design system: the site's main button, which books a call. `isCompact` is the phone bar's smaller
// size, and `children` replaces the usual label, as in the navbar, which has
// no room for the call's length.
import ExternalLink from "@/app/_components/ExternalLink";
import { BOOKING_URL } from "@/app/_data/links";

import styles from "@/app/_styling/design_system.module.css";

export default function BookingButton({
  isCompact = false,
  className = "",
  children = "Schedule a 30-Minute Call",
  onClick,
}) {
  return (
    <ExternalLink
      href={BOOKING_URL}
      className={`${styles.button} ${isCompact ? styles.button_compact : ""} ${className}`}
      onClick={onClick}
    >
      {children}
    </ExternalLink>
  );
}
