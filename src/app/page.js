// The landing page: one component per section, in order.
import Book from "@/app/_components/landing/Book";
import Hero from "@/app/_components/landing/Hero";
import HowIHelp from "@/app/_components/landing/HowIHelp";
import Introduction from "@/app/_components/landing/Introduction";
import LetsTalk from "@/app/_components/landing/LetsTalk";
import MeetMark from "@/app/_components/landing/MeetMark";
import Proof from "@/app/_components/landing/Proof";
import SalesInsights from "@/app/_components/landing/SalesInsights";
import Testimonials from "@/app/_components/landing/Testimonials";
import Videos from "@/app/_components/landing/Videos";
import StructuredData from "@/app/_components/StructuredData";
import { SITE_DESCRIPTION } from "@/app/_data/site";
import { HOME_STRUCTURED_DATA } from "@/app/_data/structuredData";

export const metadata = {
  // The old home page's title, word for word: absolute leaves off the layout's site-name suffix.
  title: {
    absolute:
      "Value-Based B2B Sales Coach | Turn Interest Into Revenue | Mark Phinick",
  },
  description: SITE_DESCRIPTION,
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <main id="page">
      <Hero />
      <Introduction />
      <Proof />
      <HowIHelp />
      <Testimonials />
      <Videos />
      <SalesInsights />
      <Book />
      <MeetMark />
      <LetsTalk />
      <StructuredData data={HOME_STRUCTURED_DATA} />
    </main>
  );
}
