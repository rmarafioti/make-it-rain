// A menu link, in the navbar and the footer. Next.js does nothing when a link's address is already
// the page's own, so a second click on the same section's link wouldn't scroll back to it: this
// scrolls to the section itself whenever it is on the page, and sends the navbar's line straight
// there. A Client Component for that click.
"use client";

import Link from "next/link";

import { holdSection } from "@/app/_hooks/useCurrentSection";

export default function NavLink({ href, onClick, children, ...props }) {
  function handleClick(event) {
    onClick?.();
    // Opening the link in a new tab or window leaves this page where it is.
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    const sectionId = href.split("#")[1];
    const section = sectionId && document.getElementById(sectionId);
    if (!section) return;
    holdSection(sectionId);
    section.scrollIntoView();
  }

  return (
    <Link href={href} onClick={handleClick} {...props}>
      {children}
    </Link>
  );
}
