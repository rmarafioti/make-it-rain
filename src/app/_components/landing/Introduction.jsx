// Landing page, section 2: Mark's introduction video, right under the hero and on its
// background, so its top shows at the bottom of the screen.
import Section from "@/app/_components/layout/Section";
import VideoPlayer from "@/app/_components/VideoPlayer";
import { INTRODUCTION } from "@/app/_data/videos";

export default function Introduction() {
  return (
    <Section isContinued>
      {/* The headline above says the same, so this one is for screen readers and search engines. */}
      <h2 className="visually_hidden">{INTRODUCTION.title}</h2>
      <VideoPlayer {...INTRODUCTION} sizes="(max-width: 950px) 100vw, 900px" />
    </Section>
  );
}
