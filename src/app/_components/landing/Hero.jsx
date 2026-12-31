// Landing page, section 1: the animated logo beside the headline, the subheader, what Mark does with his
// photo, and the booking button. On a computer the rain's line becomes the headline's underline, and
// all of it grows with the screen, which it nearly fills.
import Image from "next/image";

import BookingButton from "@/app/_components/layout/BookingButton";
import MediaRow from "@/app/_components/layout/MediaRow";
import Section from "@/app/_components/layout/Section";
import { markPhoto } from "@/app/_data/photos";
import RainLogo from "./RainLogo";

import system from "@/app/_styling/design_system.module.css";
import styles from "@/app/_styling/landing_page.module.css";
import rain from "@/app/_styling/rain_logo.module.css";

// The largest it is shown, on a large screen. landing_page.module.css sets its size.
const PHOTO_WIDTH = 162;

export default function Hero() {
  return (
    <Section className={styles.hero}>
      <MediaRow picture={<RainLogo />}>
        <h1>
          <span className={styles.headline_line}>
            Get B2B buyers’ attention.
          </span>{" "}
          <span className={styles.headline_line}>Keep deals moving.</span>{" "}
          <span className={styles.headline_line}>
            <span className={rain.underline}>Turn interest into revenue.</span>
          </span>
        </h1>
        <p className={system.subheader}>
          <span className={styles.subheader_line}>
            You have promising opportunities in your pipeline,
          </span>{" "}
          <span className={styles.subheader_line}>
            but too few are turning into revenue.
          </span>
        </p>
        <div className={styles.mark_says}>
          <Image
            src={markPhoto.src}
            alt={markPhoto.alt}
            width={PHOTO_WIDTH}
            height={PHOTO_WIDTH}
            loading="eager"
            className={styles.mark_photo}
          />
          <p>
            I’m Mark Phinick, a value-based B2B sales coach. I work alongside
            reps and selling founders on live B2B deals with enterprise and
            mid-market buyers.
            <br />
            <a href="#working-together">
              See what working together looks like.
            </a>
          </p>
        </div>
        <BookingButton />
      </MediaRow>
    </Section>
  );
}
