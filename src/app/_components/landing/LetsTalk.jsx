// Landing page, section 11: Let's talk, the old site's footer: the invitation to a first call, the FAQ
// link and the booking button. It is on Meet Mark's background, and isn't in the menu, which marks
// Meet Mark while it is in view.
import Link from "next/link";
import { FaComments } from "react-icons/fa6";

import BookingButton from "@/app/_components/layout/BookingButton";
import Section from "@/app/_components/layout/Section";
import { FAQ_PATH } from "@/app/_data/links";

import system from "@/app/_styling/design_system.module.css";
import styles from "@/app/_styling/landing_page.module.css";

export default function LetsTalk() {
  return (
    <Section id="lets-talk" isContinued>
      <div className={system.icon_behind}>
        <h2>Let’s talk.</h2>
        <p>
          <strong>We can start with one deal.</strong>
        </p>
        <p>
          Schedule an introductory conversation to discuss what you&apos;re
          working on, what&apos;s getting in the way and whether it makes sense
          to work together.
        </p>
        <p>
          Have questions before scheduling? Read the{" "}
          <Link href={FAQ_PATH}>B2B Sales Coaching FAQ</Link>.
        </p>
        <BookingButton />
        <FaComments aria-hidden="true" className={styles.speech} />
      </div>
    </Section>
  );
}
