// Wraps the FAQ's questions. Opening one closes the one that was open, and when that one is above, the
// page would slide up under the visitor's pointer. This scrolls along with the slide, so the question
// they clicked stays where it was.
"use client";

import { useEffect, useRef } from "react";

// A little longer than the answers' slide (0.3s in faq_list.module.css).
const HOLD_MS = 400;

export default function HoldInPlace({ className, children }) {
  const stopRef = useRef(null);

  useEffect(() => () => stopRef.current?.(), []);

  function hold(event) {
    const question = event.target.closest("summary");
    if (!question) return;

    stopRef.current?.();
    const startTop = question.getBoundingClientRect().top;
    const startTime = performance.now();
    let frame = requestAnimationFrame(follow);

    function follow() {
      const moved = question.getBoundingClientRect().top - startTop;
      // Instant, since the page's own scrolling is smooth (globals.css).
      if (moved) window.scrollBy({ top: moved, behavior: "instant" });
      if (performance.now() - startTime < HOLD_MS) {
        frame = requestAnimationFrame(follow);
      } else {
        stop();
      }
    }

    // A visitor who starts to scroll takes over.
    function stop() {
      cancelAnimationFrame(frame);
      window.removeEventListener("wheel", stop);
      window.removeEventListener("touchmove", stop);
      stopRef.current = null;
    }

    window.addEventListener("wheel", stop, { passive: true });
    window.addEventListener("touchmove", stop, { passive: true });
    stopRef.current = stop;
  }

  return (
    <div className={className} onClick={hold}>
      {children}
    </div>
  );
}
