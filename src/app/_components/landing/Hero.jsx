// Landing page, section 1: the animated logo at the right of the headline, the subheader, what Mark does beside his
// photo, and the booking button.
import Image from "next/image";

import BookingButton from "@/app/_components/layout/BookingButton";
import MediaRow from "@/app/_components/layout/MediaRow";
import Section from "@/app/_components/layout/Section";
import { markPhoto } from "@/app/_data/photos";
import RainLogo from "./RainLogo";

import system from "@/app/_styling/design_system.module.css";
import styles from "@/app/_styling/landing_page.module.css";

const PHOTO_WIDTH = 104;

export default function Hero() {
  return (
    <Section>
      <MediaRow picture={<RainLogo />} imageOnRight>
        <h1>
          <span className={styles.headline_line}>
            Get B2B buyers’ attention.
          </span>{" "}
          <span className={styles.headline_line}>Keep deals moving.</span>{" "}
          <span className={styles.headline_line}>
            Turn interest into revenue.
          </span>
        </h1>
        <p className={system.subheader}>
          You have promising opportunities in your pipeline, but too few are
          turning into revenue.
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
            As a value-based B2B sales coach, I work alongside reps and selling
            founders on live B2B deals with enterprise and mid-market buyers.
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
