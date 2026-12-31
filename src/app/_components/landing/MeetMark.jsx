// Landing page, section 10: who Mark is, beside his photo.
import MediaRow from "@/app/_components/layout/MediaRow";
import Section from "@/app/_components/layout/Section";
import { markPhoto } from "@/app/_data/photos";

import system from "@/app/_styling/design_system.module.css";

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
    </Section>
  );
}
