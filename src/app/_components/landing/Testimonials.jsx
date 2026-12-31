// Landing page, section 6: three client testimonials side by side: the strongest line in front
// of a large quotation mark, the rest of the quote, then who said it. The
// booking button follows.
import BookingButton from "@/app/_components/layout/BookingButton";
import Section from "@/app/_components/layout/Section";
import Stack from "@/app/_components/layout/Stack";
import { TESTIMONIALS } from "@/app/_data/testimonials";

import styles from "@/app/_styling/landing_page.module.css";

// Half of the large quotation mark: a round foot with a tail curving up from it. It is drawn, since neither of
// the site's fonts has a rounded one.
const QUOTE_MARK =
  "M28.5 2C13 6 2 16.5 2 29.5A11.5 11.5 0 1 0 14.5 18C15.5 12.5 21 8 30 5.5Z";

export default function Testimonials() {
  return (
    <Section id="what-clients-say">
      {/* The old site's #clients links land here too. */}
      <h2 id="clients">What Clients Say</h2>
      <div className={styles.testimonials}>
        {TESTIMONIALS.map(({ name, title, company, highlight, quote }) => (
          <figure key={name} className={styles.testimonial}>
            <svg
              viewBox="2 2 66 39"
              aria-hidden="true"
              className={styles.quote_open}
            >
              <path d={QUOTE_MARK} />
              <path d={QUOTE_MARK} transform="translate(37)" />
            </svg>
            <blockquote>
              <p className={styles.quote_highlight}>{highlight}</p>
              <p>{quote}</p>
            </blockquote>
            <figcaption>
              <strong>{name}</strong>
              <br />
              {title}
              <br />
              {company}
            </figcaption>
          </figure>
        ))}
      </div>
      <div className={styles.section_part}>
        <Stack>
          <h3>Have a deal you&apos;re working on?</h3>
          <p>We can start with one deal.</p>
          <BookingButton />
        </Stack>
      </div>
    </Section>
  );
}
