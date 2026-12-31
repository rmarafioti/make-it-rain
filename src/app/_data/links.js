// The addresses the site links to in more than one place, or that may change, and the menu's links.
export const FAQ_PATH = "/enterprise-deal-coaching-faq";
export const BOOKING_URL = "https://calendly.com/mphinick/30min";
export const PLAYLIST_URL =
  "https://www.youtube.com/playlist?list=PLwRdJUyeYZA9dgTTuBThO597JUILIxODC";

// The paperback. Amazon offers the Kindle edition on the same page.
export const BOOK_URL = "https://a.co/d/03ka8DL4";
export const LINKEDIN_URL = "https://www.linkedin.com/in/markphinick/";

// The menu's links, in order, in the navbar and the footer. `sections` are the ids of the landing
// page's sections a link stands for: the navbar marks the link while one of them is in view.
export const NAV_LINKS = [
  {
    href: "/#how-i-help",
    label: "How I Help",
    sections: ["how-i-help", "working-together"],
  },
  {
    href: "/#what-clients-say",
    label: "What Clients Say",
    sections: ["what-clients-say"],
  },
  { href: "/#conversations", label: "Videos", sections: ["conversations"] },
  { href: "/blog", label: "Sales Insights", sections: ["blog"] },
  { href: "/#book", label: "My Book", sections: ["book"] },
  {
    href: "/#meet-mark",
    label: "Meet Mark",
    sections: ["meet-mark"],
  },
  { href: FAQ_PATH, label: "FAQs", sections: [] },
];
