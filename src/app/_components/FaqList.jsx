// The FAQ page's questions. An answer slides open on a click on its question, with the browser's own
// <details>, so it works without JavaScript and every answer is in the page for search engines. Their
// shared name keeps one open at a time, and the others fade while it is (faq_list.module.css).
import { FaChevronDown } from "react-icons/fa6";

import HoldInPlace from "@/app/_components/HoldInPlace";
import MarkdownText from "@/app/_components/MarkdownText";

import designSystem from "@/app/_styling/design_system.module.css";
import styles from "@/app/_styling/faq_list.module.css";

export default function FaqList({ faqs }) {
  return (
    <HoldInPlace className={styles.list}>
      {faqs.map(({ question, answer }) => (
        <details key={question} name="faq" className={styles.faq}>
          <summary className={styles.question}>
            <h2 className={designSystem.subheader}>{question}</h2>
            <FaChevronDown className={styles.arrow} aria-hidden="true" />
          </summary>
          <div className={styles.answer}>
            <MarkdownText text={answer} />
          </div>
        </details>
      ))}
    </HoldInPlace>
  );
}
