// Which section of the page the visitor is looking at, by its id, for the navbar's indicator line.
// It is read from the scroll position, not the address, so it is right however they got there. An
// empty string when the section has no id (the hero) or the page has no sections.
//
// A click on a link to a section names that section at once (holdSection), and it stays the current
// one until the page stops scrolling, so the line doesn't stop at every section on the way.
import { useSyncExternalStore } from "react";

// A section becomes the current one when its top passes this line: 40% down the screen, but never
// lower than 300px, so a short section reached from the menu counts on a tall screen too.
const LINE_SHARE = 0.4;
const LINE_MAX = 300;

// With no scroll event for this long, in milliseconds, the page has stopped.
const SCROLL_END_DELAY = 200;

const listeners = new Set();
let heldSection = null;
let releaseTimer;

function notify() {
  listeners.forEach((listener) => listener());
}

function releaseSection() {
  if (heldSection === null) return;
  clearTimeout(releaseTimer);
  heldSection = null;
  notify();
}

function restartReleaseTimer() {
  clearTimeout(releaseTimer);
  releaseTimer = setTimeout(releaseSection, SCROLL_END_DELAY);
}

function handleScroll() {
  if (heldSection !== null) restartReleaseTimer();
  notify();
}

export function holdSection(id) {
  heldSection = id;
  restartReleaseTimer();
  notify();
}

function subscribe(listener) {
  listeners.add(listener);
  window.addEventListener("scroll", handleScroll, { passive: true });
  window.addEventListener("resize", notify);
  // The visitor takes over the scrolling, so the position counts again.
  window.addEventListener("wheel", releaseSection, { passive: true });
  window.addEventListener("touchmove", releaseSection, { passive: true });
  return () => {
    listeners.delete(listener);
    window.removeEventListener("scroll", handleScroll);
    window.removeEventListener("resize", notify);
    window.removeEventListener("wheel", releaseSection);
    window.removeEventListener("touchmove", releaseSection);
  };
}

function getCurrentSection() {
  if (heldSection !== null) return heldSection;

  const line = Math.min(window.innerHeight * LINE_SHARE, LINE_MAX);
  const passed = [...document.querySelectorAll("main > section")].filter(
    (section) => section.getBoundingClientRect().top <= line,
  );
  return passed.at(-1)?.id ?? "";
}

// The static page is built with no section marked.
function getServerSection() {
  return "";
}

export function useCurrentSection() {
  return useSyncExternalStore(subscribe, getCurrentSection, getServerSection);
}
