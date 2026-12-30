// The FAQ page's large icon: the speech bubbles from Let's talk on the landing page, with a question mark
// cut out of the front one. Decorative, so screen readers skip it.
import { FaComments, FaQuestion } from "react-icons/fa6";

export default function QuestionBubbles({ className }) {
  return (
    <svg
      viewBox="0 0 640 512"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <FaComments size="100%" />
      {/* In the page's background color, centered in the front bubble. */}
      <FaQuestion x={95.5} y={65} size={225} color="var(--background)" />
    </svg>
  );
}
