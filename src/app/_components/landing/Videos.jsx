// Landing page, section 7: three videos side by side, and a link to the rest on YouTube. The
// introduction video has its own section (Introduction.jsx).
import ExternalLink from "@/app/_components/ExternalLink";
import Section from "@/app/_components/layout/Section";
import Stack from "@/app/_components/layout/Stack";
import VideoPlayer from "@/app/_components/VideoPlayer";
import { PLAYLIST_URL } from "@/app/_data/links";
import { VIDEOS } from "@/app/_data/videos";

import styles from "@/app/_styling/landing_page.module.css";

function Video({ title, description, ...player }) {
  return (
    <Stack>
      <VideoPlayer title={title} {...player} />
      <h3>{title}</h3>
      <p>{description}</p>
    </Stack>
  );
}

export default function Videos() {
  return (
    <Section id="conversations">
      {/* The videos need no visible heading: this one is for screen readers and search engines. */}
      <h2 className="visually_hidden">Videos</h2>
      <div className={styles.video_row}>
        {VIDEOS.map((video) => (
          <Video
            key={video.id}
            {...video}
            sizes="(max-width: 950px) 100vw, 279px"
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
