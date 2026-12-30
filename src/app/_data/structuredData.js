// Structured data for search engines and AI tools. Who Mark is and what the business does, carried over
// from the old site's home page, with Mark's title as on the rest of the site, each
// article's own, and the FAQ page's.
import { LINKEDIN_URL } from "./links";
import { SITE_URL } from "./site";

const ORGANIZATION_ID = `${SITE_URL}/#organization`;
const PERSON_ID = `${SITE_URL}/#person`;

export const HOME_STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORGANIZATION_ID,
      name: "Let's Make It Rain",
      url: SITE_URL,
      description:
        "Let's Make It Rain helps B2B software, SaaS, and AI software companies move stalled enterprise deals forward by strengthening business cases, equipping internal champions, and improving customer decision readiness.",
      founder: { "@id": PERSON_ID },
    },
    {
      "@type": "Person",
      "@id": PERSON_ID,
      name: "Mark Phinick",
      jobTitle: "B2B Sales Coach",
      url: SITE_URL,
      worksFor: { "@id": ORGANIZATION_ID },
      sameAs: [LINKEDIN_URL],
      knowsAbout: [
        "Enterprise deal coaching",
        "B2B enterprise sales",
        "Enterprise software sales",
        "Stalled enterprise deals",
        "Champion enablement",
        "Business case development",
        "Forecast accuracy in enterprise sales",
        "Enterprise buying decisions",
        "SaaS sales",
        "AI software sales",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Let's Make It Rain",
      publisher: { "@id": ORGANIZATION_ID },
    },
    {
      "@type": "Service",
      "@id": `${SITE_URL}/#service`,
      name: "Enterprise Deal Coaching",
      serviceType: "Enterprise Deal Coaching",
      provider: { "@id": ORGANIZATION_ID },
      url: SITE_URL,
      description:
        "Enterprise deal coaching for B2B software, SaaS, and AI software companies selling complex solutions into enterprise organizations.",
    },
  ],
};

// Mark and the business are named here too, since a search engine reads each page on its own.
export function articleStructuredData({ slug, title, description, published }) {
  const url = `${SITE_URL}/blog/${slug}`;

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    headline: title,
    description,
    datePublished: published,
    image: `${SITE_URL}/opengraph-image.jpg`,
    mainEntityOfPage: url,
    author: {
      "@type": "Person",
      "@id": PERSON_ID,
      name: "Mark Phinick",
      url: SITE_URL,
      sameAs: [LINKEDIN_URL],
    },
    publisher: {
      "@type": "Organization",
      "@id": ORGANIZATION_ID,
      name: "Let's Make It Rain",
      url: SITE_URL,
    },
  };
}

// The same questions and answers visitors see. An answer's links become their words, since the data is
// plain text.
export function faqStructuredData(faqs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: {
        "@type": "Answer",
        text: answer.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1"),
      },
    })),
  };
}
