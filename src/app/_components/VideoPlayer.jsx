// One video: its picture as a button, replaced by the player when clicked. Nothing of the video, or of
// YouTube's player, loads before that. Focus moves to the player, since the button it was on is gone.
// With `file`, the site plays its own copy in the browser's player, with `picture` in front; otherwise
// it is YouTube's video `id`, and `thumbnail` is the name of YouTube's picture file. It fills the width
// it is given: `sizes` tells next/image what that is.
"use client";

import { useState } from "react";
import Image from "next/image";

import { LOGO_DROP } from "@/app/_data/logoPaths";

import styles from "@/app/_styling/video_player.module.css";

// rel=0 limits the suggested videos to the same channel.
const PLAYER_SETTINGS = "autoplay=1&rel=0";

function focusPlayer(player) {
  player?.focus();
}

export default function VideoPlayer({
  id,
  title,
  thumbnail,
  file,
  picture,
  sizes,
}) {
  const [isPlaying, setIsPlaying] = useState(false);

  if (isPlaying && file) {
    return (
      <video
        ref={focusPlayer}
        className={styles.player}
        src={file}
        aria-label={title}
        controls
        autoPlay
        playsInline
      />
    );
  }

  if (isPlaying) {
    return (
      <iframe
        ref={focusPlayer}
        className={styles.player}
        src={`https://www.youtube-nocookie.com/embed/${id}?${PLAYER_SETTINGS}`}
        title={title}
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
      />
    );
  }

  return (
    <button
      type="button"
      className={styles.button}
      onClick={() => setIsPlaying(true)}
      aria-label={`Play video: ${title}`}
    >
      <Image
        src={picture ?? `https://i.ytimg.com/vi/${id}/${thumbnail}.jpg`}
        alt=""
        fill
        sizes={sizes}
        className={styles.thumbnail}
      />
      <svg viewBox="4 9 17 27" className={styles.play} aria-hidden="true">
        <path d={LOGO_DROP} fill="currentColor" />
        {/* The play icon, in the middle of the drop's round part. */}
        <path d="M10.3 23.4V31.6L17 27.5Z" className={styles.play_icon} />
      </svg>
    </button>
  );
}
