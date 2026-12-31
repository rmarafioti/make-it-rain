// The hero's picture: rain that turns into the logo when the visitor first opens the
// page (PlayOnce.jsx): in about five seconds beside the copy, where its line slides across to underline the headline, and in
// three where the copy is under it and waits for it. The first drop spreads
// into a line, four more splash onto it, the three bars grow out of it, then the last drop lands as
// the logo's own and the site's name fades in. Only CSS moves it (rain_logo.module.css). Visitors who
// ask for less motion see the finished logo at once.
import PlayOnce from "@/app/_components/PlayOnce";
import { LOGO_BARS, LOGO_DROP } from "@/app/_data/logoPaths";
import { SITE_NAME } from "@/app/_data/site";

import styles from "@/app/_styling/rain_logo.module.css";

// How long after a drop starts to fall it reaches the ground: 92% of its 0.75s (the fall keyframes).
const FALL_SECONDS = 0.69;

// Where each drop lands (x), when it starts to fall in seconds, its size against the logo's drop, and its
// splash, each one different so they look natural. Drops next to each other land well apart in time,
// so their splashes never tangle. Each streak of a splash has an angle, a length, the radius of its
// round tip, how far it bends and how late it starts.
const DROPS = [
  {
    x: 32,
    start: 0.55,
    size: 0.48,
    splash: [
      { angle: -27, length: 7.2, tip: 0.9, bend: -2.4, delay: 0.04 },
      { angle: -7, length: 11.6, tip: 1.25, bend: -1, delay: 0 },
      { angle: 13, length: 9, tip: 1, bend: 1.2, delay: 0.02 },
      { angle: 36, length: 5.8, tip: 0.9, bend: 2.8, delay: 0.06 },
    ],
  },
  {
    x: 12.3,
    start: 0.95,
    size: 0.42,
    splash: [
      { angle: -41, length: 6.6, tip: 0.95, bend: -2.4, delay: 0.03 },
      { angle: -24, length: 8.2, tip: 1.1, bend: -1.8, delay: 0 },
      { angle: 9, length: 5.2, tip: 0.8, bend: 0.4, delay: 0.05 },
      { angle: 31, length: 7.6, tip: 1.15, bend: 2.4, delay: 0.01 },
      { angle: 43, length: 5, tip: 0.8, bend: 2, delay: 0.06 },
    ],
  },
  {
    x: 51.7,
    start: 1.1,
    size: 0.44,
    splash: [
      { angle: -30, length: 5, tip: 0.8, bend: -1.6, delay: 0.05 },
      { angle: -3, length: 7, tip: 0.95, bend: 0.6, delay: 0.03 },
      { angle: 17, length: 10.4, tip: 1.2, bend: 2.2, delay: 0 },
      { angle: 30, length: 8.6, tip: 1.05, bend: 2.6, delay: 0.02 },
      { angle: 45, length: 6, tip: 0.85, bend: 2.2, delay: 0.05 },
    ],
  },
  {
    x: 22,
    start: 1.42,
    size: 0.34,
    splash: [
      { angle: -33, length: 5.4, tip: 0.9, bend: -2, delay: 0.02 },
      { angle: -2, length: 6.8, tip: 1, bend: -0.5, delay: 0 },
      { angle: 30, length: 4.8, tip: 0.85, bend: 2, delay: 0.04 },
    ],
  },
  {
    x: 42,
    start: 1.56,
    size: 0.46,
    splash: [
      { angle: -43, length: 5.8, tip: 0.85, bend: -2.3, delay: 0.05 },
      { angle: -33, length: 8.8, tip: 1.15, bend: -2.6, delay: 0 },
      { angle: -14, length: 10, tip: 1.1, bend: -1.4, delay: 0.02 },
      { angle: 6, length: 6.2, tip: 0.85, bend: 0.3, delay: 0.04 },
      { angle: 27, length: 7, tip: 0.95, bend: 2, delay: 0.03 },
      { angle: 42, length: 4.4, tip: 0.75, bend: 1.7, delay: 0.07 },
    ],
  },
];

// When an animation starts, for rain_logo.module.css, without the long decimals that adding seconds leaves.
function toStart(seconds) {
  return { "--start": `${seconds.toFixed(2)}s` };
}

// A streak of water pointing up from 0, 0: thin at the ground, round at the tip.
function streakPath({ length, tip, bend }) {
  return [
    `M0 0Q${bend * 0.1 - tip * 0.5} ${-length * 0.6} ${bend - tip} ${-length}`,
    `A${tip} ${tip} 0 0 1 ${bend + tip} ${-length}`,
    `Q${bend * 0.1 + tip * 0.7} ${-length * 0.55} 0 0Z`,
  ].join("");
}

export default function RainLogo() {
  return (
    <PlayOnce className={styles.box} finishedClassName={styles.finished}>
      <svg
        viewBox="4 9 56 62"
        role="img"
        aria-label={SITE_NAME}
        className={styles.picture}
      >
        <rect className={styles.water} x="4" y="58.6" width="56" height="1.4" />
        {DROPS.map(({ x, start, size, splash }) => (
          <g key={x}>
            {/* The logo's drop, smaller, with the foot of it (12.5, 36) where it lands. */}
            <g
              transform={`translate(${x} 60) scale(${size}) translate(-12.5 -36)`}
            >
              <path
                className={styles.rain}
                style={toStart(start)}
                d={LOGO_DROP}
              />
            </g>
            <g transform={`translate(${x} 58.4)`}>
              {splash.map((streak) => (
                <g
                  key={streak.angle}
                  transform={`rotate(${streak.angle}) translate(0 -1.6)`}
                >
                  <path
                    className={styles.streak}
                    style={toStart(start + FALL_SECONDS + streak.delay)}
                    d={streakPath(streak)}
                  />
                </g>
              ))}
            </g>
          </g>
        ))}
        {LOGO_BARS.map((path) => (
          <path key={path} className={styles.bar} d={path} />
        ))}
        <path className={styles.last_drop} d={LOGO_DROP} />
        {/* As wide as the logo: the browser spaces the letters to fit. */}
        <text
          className={styles.name}
          x="4"
          y="69"
          textLength="56"
          lengthAdjust="spacing"
        >
          {SITE_NAME}
        </text>
      </svg>
    </PlayOnce>
  );
}
