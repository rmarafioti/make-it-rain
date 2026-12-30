// The box around the hero's animated logo (RainLogo.jsx), which plays when a visitor first opens the
// landing page. When they come back to it from another page of the site, it is already finished.
"use client";

import { useEffect, useState } from "react";

// Kept while the visitor moves around the site. Opening or reloading the site starts it over.
let hasPlayed = false;

export default function PlayOnce({ className, finishedClassName, children }) {
  const [isFinished, setIsFinished] = useState(() => hasPlayed);

  useEffect(() => {
    hasPlayed = true;
  }, []);

  // The site's name is the last to move. Finished also keeps the copy's fade, which only narrow screens
  // have, from starting when a tablet is turned.
  function handleAnimationEnd(event) {
    if (event.target.tagName === "text") setIsFinished(true);
  }

  return (
    <div
      className={`${className} ${isFinished ? finishedClassName : ""}`}
      onAnimationEnd={handleAnimationEnd}
    >
      {children}
    </div>
  );
}
