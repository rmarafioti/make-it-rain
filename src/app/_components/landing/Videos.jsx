// Landing page, section 5: the introduction video across the full width, the other two side by side
// under it, and a link to the rest on YouTube.
import ExternalLink from "@/app/_components/ExternalLink";
import Section from "@/app/_components/layout/Section";
import Stack from "@/app/_components/layout/Stack";
import VideoPlayer from "@/app/_components/VideoPlayer";
import { PLAYLIST_URL } from "@/app/_data/links";
import { VIDEOS } from "@/app/_data/videos";

import styles from "@/app/_styling/landing_page.module.css";

const [INTRODUCTION, ...OTHER_VIDEOS] = VIDEOS;

function Video({ title, description, ...player }) {
  return (
    <Stack>
      <VideoPlayer title={title} {...player} />
      <h3>{title}</h3>
      {description && <p>{description}</p>}
    </Stack>
  );
}

export default function Videos() {
  return (
    <Section id="conversations">
      {/* The videos need no visible heading: this one is for screen readers and search engines. */}
      <h2 className="visually_hidden">Videos</h2>
      <Video {...INTRODUCTION} sizes="(max-width: 950px) 100vw, 900px" />
      <div className={styles.video_row}>
        {OTHER_VIDEOS.map((video) => (
          <Video
            key={video.id}
            {...video}
            sizes="(max-width: 950px) 100vw, 434px"
          />
        ))}
      </div>
      <p>
        <ExternalLink href={PLAYLIST_URL}>
          <strong>More videos on YouTube</strong>
        </ExternalLink>
      </p>
    </Section>
  );
}
