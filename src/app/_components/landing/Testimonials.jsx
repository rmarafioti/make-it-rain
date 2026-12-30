// Landing page, section 4: three client testimonials side by side: the strongest line in front
// of a large quotation mark, the rest of the quote, then who said it. The
// booking button follows.
import { FaQuoteLeft } from "react-icons/fa6";

import BookingButton from "@/app/_components/layout/BookingButton";
import Section from "@/app/_components/layout/Section";
import Stack from "@/app/_components/layout/Stack";
import { TESTIMONIALS } from "@/app/_data/testimonials";

import styles from "@/app/_styling/landing_page.module.css";

export default function Testimonials() {
  return (
    <Section id="what-clients-say">
      {/* The old site's #clients links land here too. */}
      <h2 id="clients">What Clients Say</h2>
      <div className={styles.testimonials}>
        {TESTIMONIALS.map(({ name, title, company, highlight, quote }) => (
          <figure key={name} className={styles.testimonial}>
            <FaQuoteLeft aria-hidden="true" className={styles.quote_open} />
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
