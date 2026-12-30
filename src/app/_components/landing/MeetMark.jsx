// Landing page, section 8: who Mark is, beside a photo, then Let's talk: how clients work with Mark,
// the FAQ link and the booking button.
import Link from "next/link";
import { FaComments } from "react-icons/fa6";

import BookingButton from "@/app/_components/layout/BookingButton";
import MediaRow from "@/app/_components/layout/MediaRow";
import Section from "@/app/_components/layout/Section";
import { FAQ_PATH } from "@/app/_data/links";
import { markPhoto } from "@/app/_data/photos";

import system from "@/app/_styling/design_system.module.css";
import styles from "@/app/_styling/landing_page.module.css";

export default function MeetMark() {
  return (
    <Section id="meet-mark">
      <MediaRow image={markPhoto} headingFirst>
        <h2>Meet Mark</h2>
        <p className={system.subheader}>
          I’m Mark Phinick, founder of Let’s Make It Rain and an enterprise
          sales coach with decades of experience in enterprise technology sales
          and leadership.
        </p>
        <p>
          My career has included senior sales leadership roles at IBM and HCL,
          along with work across startups, public companies, acquisitions,
          cybersecurity, AI, IT operations, software, and services.
        </p>
        <p>
          I’ve seen strong solutions lose because buyer interest never became a
          business case executives could approve and act on. I’ve also helped
          teams overcome those barriers, which shaped how I approach enterprise
          deals today.
        </p>
        <p>
          Today, I coach founders, sales leaders, and sellers inside live
          opportunities.
        </p>
      </MediaRow>

      {/* The old site's footer. Its #lets-talk links land here. */}
      <div
        id="lets-talk"
        className={`${system.icon_behind} ${styles.section_part}`}
      >
        <h3>Let’s talk.</h3>
        <p>
          Some clients engage me on an ongoing basis to work alongside them and
          their sales teams across multiple opportunities. Others engage me when
          they need help with a specific deal.
        </p>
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
        <BookingButton>Schedule an Intro Conversation</BookingButton>
        <FaComments aria-hidden="true" className={styles.speech} />
      </div>
    </Section>
  );
}
