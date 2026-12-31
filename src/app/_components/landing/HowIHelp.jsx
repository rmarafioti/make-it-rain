// Landing page, sections 4 and 5: the four things a champion needs, each a question in a speech bubble,
// then What working together looks like, a section of its own that isn't in the menu.
import { FaBullseye, FaChartLine, FaScaleBalanced } from "react-icons/fa6";

import MediaRow from "@/app/_components/layout/MediaRow";
import Section from "@/app/_components/layout/Section";
import { markWorkingPhoto } from "@/app/_data/photos";

import styles from "@/app/_styling/design_system.module.css";
import landing from "@/app/_styling/landing_page.module.css";

const QUESTIONS = [
  {
    title: "Cost of inaction",
    question: "Does the cost of doing nothing exceed the cost of change?",
  },
  {
    title: "Executive ownership",
    question:
      "Which executive owns the business outcome and is sponsoring the investment?",
  },
  {
    title: "Business case",
    question:
      "Can your champion defend the recommendation financially when you’re not in the room?",
  },
  {
    title: "Execution",
    question:
      "Is there a credible go-live plan tied to increasing revenue, reducing costs or minimizing risk?",
  },
];

const COMMITMENTS = [
  {
    text: "We'll also challenge whether the opportunity is worth pursuing.",
    Icon: FaScaleBalanced,
  },
  {
    text: "We measure progress by the decisions buyers make and the commitments they fulfill.",
    Icon: FaChartLine,
  },
  {
    text: "The goal: Turn buyer interest into revenue, make clients wildly successful, and earn expansion and referrals.",
    Icon: FaBullseye,
  },
];

export default function HowIHelp() {
  return (
    <>
      <Section id="how-i-help">
        <h2>How I Help</h2>
        <p className={styles.subheader}>
          Have you equipped your champion to sell when you’re not in the room?
        </p>
        <p>
          When I review a live opportunity, I look for four things your champion
          needs to make the case internally. Where does your champion need help
          moving the deal forward?
        </p>
        <ul className={landing.questions}>
          {QUESTIONS.map(({ title, question }) => (
            <li key={title} className={landing.question}>
              <h3>{title}</h3>
              <p className={landing.bubble}>{question}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="working-together">
        <MediaRow
          image={markWorkingPhoto}
          imageClassName={landing.round_photo}
          imageOnRight
          headingFirst
        >
          <h2>What working together looks like</h2>
          <p className={styles.subheader}>
            Bring me a live opportunity you&apos;re working on. Or bring me into
            a deal that’s already stalled.
          </p>
          <p>
            We&apos;ll review what&apos;s happened, what the buyer has and
            hasn&apos;t done, and what&apos;s standing between interest and a
            decision.
          </p>
          <p>
            Some clients engage me on an ongoing basis to work alongside them
            and their sales teams across multiple opportunities. Others engage
            me when they need help with a specific deal.
          </p>
        </MediaRow>
        <p className={landing.list_label}>
          Depending on where you are in the deal, we might:
        </p>
        <ul className={`${styles.list} ${landing.rain_list}`}>
          <li>
            Prepare for a critical discovery call, executive meeting or
            negotiation.
          </li>
          <li>
            Review customer conversations and identify what we may have missed.
          </li>
          <li>Quantify the financial impact of delaying a decision.</li>
          <li>Develop a recommendation your champion can defend internally.</li>
          <li>
            Determine who needs to be involved and what the buyer should do
            next.
          </li>
        </ul>
        <ul className={landing.commitments}>
          {COMMITMENTS.map(({ text, Icon }) => (
            <li key={text} className={landing.commitment}>
              <Icon aria-hidden="true" />
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
