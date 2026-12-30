// The desktop navbar's indicator: one line that slides to the menu link marked aria-current, and fades
// out when no link is. `current` is that link's address, so the line moves when it changes. A
// Client Component, since it measures where the link is.
"use client";

import { useEffect, useRef } from "react";

import styles from "@/app/_styling/navbar.module.css";

export default function NavIndicator({ current }) {
  const lineRef = useRef(null);

  useEffect(() => {
    const line = lineRef.current;
    const links = line.parentElement;
    const link = links.querySelector(`.${styles.nav_link}[aria-current]`);

    function moveToLink() {
      // No link to mark, or the links are hidden on a narrower screen.
      if (!link?.offsetWidth) {
        line.style.opacity = 0;
        return;
      }

      // Coming back from hidden, it appears under its link rather than sliding from the last one.
      const wasHidden = line.style.opacity !== "1";
      if (wasHidden) line.style.transition = "none";
      line.style.width = `${link.offsetWidth}px`;
      line.style.transform = `translate(${link.offsetLeft}px, ${link.offsetTop + link.offsetHeight}px)`;
      if (wasHidden) {
        // Reading the position applies the move before the transition is back on.
        line.getBoundingClientRect();
        line.style.transition = "";
      }
      line.style.opacity = 1;
    }

    moveToLink();

    // The links move when the window is resized or the font finishes loading.
    const observer = new ResizeObserver(moveToLink);
    observer.observe(links);
    if (link) observer.observe(link);
    return () => observer.disconnect();
  }, [current]);

  return <span ref={lineRef} aria-hidden="true" className={styles.indicator} />;
}
