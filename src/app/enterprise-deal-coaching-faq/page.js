// The FAQ page, at the old site's address: Mark's questions and answers, then the booking button.
import FaqList from "@/app/_components/FaqList";
import BookingButton from "@/app/_components/layout/BookingButton";
import Section from "@/app/_components/layout/Section";
import QuestionBubbles from "@/app/_components/QuestionBubbles";
import StructuredData from "@/app/_components/StructuredData";
import { FAQS } from "@/app/_data/faqs";
import { FAQ_PATH } from "@/app/_data/links";
import { faqStructuredData } from "@/app/_data/structuredData";

import designSystem from "@/app/_styling/design_system.module.css";
import styles from "@/app/_styling/faq_list.module.css";

export const metadata = {
  // The old page's title and description, word for word: absolute leaves off the layout's site-name
  // suffix.
  title: { absolute: "Value-Based B2B Sales Coaching FAQ | Mark Phinick" },
  description:
    "Learn how Mark Phinick coaches founders and reps on live B2B deals, when to engage him, how to equip champions, and how coaching differs from training or a fractional CRO.",
  alternates: { canonical: FAQ_PATH },
};

export default function FaqPage() {
  return (
    <main id="page">
      <Section>
        <div className={designSystem.icon_behind}>
          <h1>B2B Sales Coaching FAQ</h1>
          <QuestionBubbles className={styles.bubbles} />
          <FaqList faqs={FAQS} />
        </div>
        <BookingButton>Schedule an Intro Conversation</BookingButton>
      </Section>
      <StructuredData data={faqStructuredData(FAQS)} />
    </main>
  );
}
