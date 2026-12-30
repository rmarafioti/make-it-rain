// The FAQ page's structured data, which must match what visitors see.
import { describe, expect, it } from "vitest";

import { FAQS } from "./faqs";
import { faqStructuredData } from "./structuredData";

describe("faqStructuredData", () => {
  it("has every question, in order", () => {
    const { mainEntity } = faqStructuredData(FAQS);

    expect(mainEntity.map(({ name }) => name)).toEqual(
      FAQS.map(({ question }) => question),
    );
  });

  it("replaces a link with its words", () => {
    const faqs = [
      {
        question: "How?",
        answer: "[Book a call](https://example.com) to talk.",
      },
    ];

    const { mainEntity } = faqStructuredData(faqs);

    expect(mainEntity[0].acceptedAnswer.text).toBe("Book a call to talk.");
  });

  it("leaves no Markdown in the site's answers", () => {
    const { mainEntity } = faqStructuredData(FAQS);

    for (const { acceptedAnswer } of mainEntity) {
      expect(acceptedAnswer.text).not.toMatch(/[[\]*_#]/);
    }
  });
});
