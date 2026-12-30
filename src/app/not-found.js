// The page shown for an address that doesn't exist, with the ways back into the site.
import Link from "next/link";

import Section from "@/app/_components/layout/Section";

export const metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <main id="page">
      <Section>
        <h1>Page not found</h1>
        <p>This page doesn’t exist, or its address has changed.</p>
        <p>
          Go to the <Link href="/">home page</Link>, or read the{" "}
          <Link href="/blog">Sales Insights</Link>.
        </p>
      </Section>
    </main>
  );
}
