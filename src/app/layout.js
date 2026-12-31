// The root layout around every page: the navbar, the footer, the site's fonts, and the site-wide
// metadata.
// The RSS feed isn't linked while the CMS isn't wired in (docs/site.md, Quirks). The icons are
// icon.svg and favicon.ico for browser tabs, icon1.png for Android and search results, and apple-icon.png for
// iPhones.
import { Bitter, Libre_Franklin } from "next/font/google";

import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/app/_data/site";
import Navbar from "@/app/_layout/Navbar";
import Footer from "@/app/_layout/Footer";

import "./globals.css";

// The site's fonts, as variables on <html>: Bitter for headings and subheaders (globals.css's
// --displayFont) and Libre Franklin for everything else (--bodyFont).
const bitter = Bitter({
  variable: "--font-bitter",
  weight: ["500", "700"],
  subsets: ["latin"],
});

const libreFranklin = Libre_Franklin({
  variable: "--font-libre-franklin",
  style: ["normal", "italic"],
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_NAME, template: `%s | ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  // Shared links: each page's own title and description, with the picture its
  // opengraph-image.js draws.
  openGraph: { siteName: SITE_NAME, type: "website", locale: "en_US" },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }) {
  return (
    // data-scroll-behavior tells Next.js to keep the smooth scrolling (globals.css) to links within a
    // page: a new page opens at its top at once.
    <html
      lang="en"
      className={`${bitter.variable} ${libreFranklin.variable}`}
      data-scroll-behavior="smooth"
    >
      <body>
        <a href="#page" className="skip_link">
          Skip to Content
        </a>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
