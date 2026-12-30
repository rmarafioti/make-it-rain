// Landing page, section 7: Mark's book: its cover beside its title, what it covers and where to buy
// it.
import ExternalLink from "@/app/_components/ExternalLink";
import MediaRow from "@/app/_components/layout/MediaRow";
import Section from "@/app/_components/layout/Section";
import { BOOK_URL } from "@/app/_data/links";
import { bookCover } from "@/app/_data/photos";

import styles from "@/app/_styling/design_system.module.css";
import landing from "@/app/_styling/landing_page.module.css";

// Narrower than the other images, since the cover is much taller than it is wide.
const COVER_WIDTH = 224;

export default function Book() {
  return (
    <Section id="book">
      <MediaRow
        image={bookCover}
        imageWidth={COVER_WIDTH}
        imageClassName={landing.book_cover}
        imageOnRight
      >
        <h2>When Deals Go Quiet</h2>
        <p className={styles.subheader}>
          Navigating the Silence Between Interest and Decision in Enterprise
          Sales
        </p>
        <p>
          Why promising enterprise deals stall, what sellers often miss, and how
          to help champions move decisions forward when the seller isn’t in the
          room.
        </p>
        <ExternalLink
          href={BOOK_URL}
          className={`${styles.button} ${styles.button_secondary}`}
        >
          Buy the Book
        </ExternalLink>
      </MediaRow>
    </Section>
  );
}
