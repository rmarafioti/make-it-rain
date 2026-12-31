// The site navigation, always in view: the logo (the link home) and links on desktop, the logo and
// a menu button on narrower screens. "Schedule a Call" is always showing in both.
// On desktop, a line slides under the link that shows where the visitor is: the section in view on
// the landing page, the page elsewhere. The link is marked aria-current too. The mobile menu slides
// down from under the phone bar, and closes on a link click, on Escape (focus returns to the menu
// button), on a tap outside the bar, and on every navigation. A Client Component for the mobile
// menu's open state, the current path and the section in view.
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import BookingButton from "@/app/_components/layout/BookingButton";
import { NAV_LINKS } from "@/app/_data/links";
import { SITE_NAME } from "@/app/_data/site";
import { holdSection, useCurrentSection } from "@/app/_hooks/useCurrentSection";
import Logo from "./Logo";
import NavIndicator from "./NavIndicator";
import NavLink from "./NavLink";

/* naming conventions to define responsive design */
import pc from "@/app/_styling/navbar.module.css";
import mobile from "@/app/_styling/mobile_nav.module.css";

export default function Navbar() {
  const pathname = usePathname();
  const currentSection = useCurrentSection();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  // The page the menu was last opened or closed on. When the path changes the menu closes,
  // during the render rather than in an effect, so it never shows open on the new page.
  const [menuPathname, setMenuPathname] = useState(pathname);
  const mobileBarRef = useRef(null);
  const menuButtonRef = useRef(null);

  if (pathname !== menuPathname) {
    setMenuPathname(pathname);
    setIsMenuOpen(false);
  }

  // While the menu is open, Escape closes it and returns focus to the menu button, and a tap or
  // click anywhere outside the phone bar closes it.
  useEffect(() => {
    if (!isMenuOpen) return;

    function handleKeyDown(event) {
      if (event.key !== "Escape") return;
      setIsMenuOpen(false);
      menuButtonRef.current?.focus();
    }

    function handlePointerDown(event) {
      if (mobileBarRef.current?.contains(event.target)) return;
      setIsMenuOpen(false);
    }

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [isMenuOpen]);

  function isActive(href) {
    return pathname === href;
  }

  // A desktop link's aria-current: its page, a page under it (an article, for Sales Insights), or its
  // section while that is in view on the landing page.
  function getCurrent({ href, sections }) {
    if (isActive(href)) return "page";
    if (pathname.startsWith(`${href}/`)) return "location";
    if (isActive("/") && sections.includes(currentSection)) return "location";
    return undefined;
  }

  function toggleMenu() {
    setIsMenuOpen((prev) => !prev);
  }

  function closeMenu() {
    setIsMenuOpen(false);
  }

  // The logo goes to the top of the landing page, also when the visitor is already on it,
  // where the link alone may leave the page scrolled.
  function goToTop() {
    closeMenu();
    if (pathname !== "/") return;
    // The hero has no id, so the line fades out at once.
    holdSection("");
    window.scrollTo(0, 0);
  }

  return (
    <nav>
      <div className={pc.link_container}>
        <Link
          href="/"
          aria-current={isActive("/") ? "page" : undefined}
          aria-label={SITE_NAME}
          onClick={goToTop}
        >
          <Logo />
        </Link>
        {NAV_LINKS.map((link) => (
          <NavLink
            key={link.href}
            href={link.href}
            className={pc.nav_link}
            aria-current={getCurrent(link)}
          >
            {link.label}
          </NavLink>
        ))}
        <BookingButton className={pc.desktop_call}>
          Schedule a Call
        </BookingButton>
        <NavIndicator current={NAV_LINKS.find(getCurrent)?.href} />
      </div>

      {/* mobile navigation bar, with its menu below */}
      <div ref={mobileBarRef} className={pc.mobile_nav}>
        <Link
          href="/"
          aria-current={isActive("/") ? "page" : undefined}
          aria-label={SITE_NAME}
          onClick={goToTop}
        >
          <Logo />
        </Link>
        <BookingButton isCompact className={pc.mobile_call} onClick={closeMenu}>
          Schedule a Call
        </BookingButton>
        {/* hamburger menu */}
        <button
          ref={menuButtonRef}
          type="button"
          id={mobile.hamMenuContainer}
          onClick={toggleMenu}
          aria-label="Menu"
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
        >
          <span
            className={`${mobile.menuButtonBurger} ${
              isMenuOpen ? mobile.open : ""
            }`}
          ></span>
        </button>

        {/* The menu's panel, sliding down from under the bar when opened (navbar.module.css). */}
        <div
          className={`${pc.menuPanel} ${isMenuOpen ? pc.menuPanelOpen : ""}`}
        >
          <ul id="mobile-menu" className={pc.menu}>
            {NAV_LINKS.map((link) => (
              <li key={link.href} className={pc.menuItem}>
                <NavLink
                  href={link.href}
                  className={mobile.nav_link}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  onClick={closeMenu}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}
