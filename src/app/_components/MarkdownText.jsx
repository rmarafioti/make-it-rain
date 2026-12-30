// Markdown text, an article or an FAQ's answer, as React elements, in the design system's stack. The Markdown never
// becomes raw HTML: a tag in the text, such as a prompt's <company>, shows as the words typed.
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import ExternalLink from "@/app/_components/ExternalLink";
import Stack from "@/app/_components/layout/Stack";

import designSystem from "@/app/_styling/design_system.module.css";
import styles from "@/app/_styling/markdown_text.module.css";

function TextLink({ href, children }) {
  if (href.startsWith("/")) return <Link href={href}>{children}</Link>;
  return <ExternalLink href={href}>{children}</ExternalLink>;
}

function BulletList({ children }) {
  return <ul className={designSystem.list}>{children}</ul>;
}

function NumberedList({ start, children }) {
  return (
    <ol start={start} className={designSystem.list}>
      {children}
    </ol>
  );
}

// A table wider than the screen scrolls inside this box, by keyboard too, so the page never does.
function Table({ children }) {
  return (
    <div
      className={styles.table_box}
      role="region"
      aria-label="Table"
      tabIndex={0}
    >
      <table>{children}</table>
    </div>
  );
}

const COMPONENTS = {
  a: TextLink,
  ul: BulletList,
  ol: NumberedList,
  table: Table,
};

export default function MarkdownText({ text }) {
  return (
    <div className={styles.text}>
      <Stack>
        <ReactMarkdown remarkPlugins={[remarkGfm]} components={COMPONENTS}>
          {text}
        </ReactMarkdown>
      </Stack>
    </div>
  );
}
