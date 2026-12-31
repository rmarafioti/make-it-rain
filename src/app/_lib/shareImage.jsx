// Draws the picture shown with a shared link: the logo, the page's title and Mark's photo. Each page's
// opengraph-image.js calls it, when the site is built.
import "server-only";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

import { LOGO_BARS, LOGO_DROP } from "@/app/_data/logoPaths";
import { SITE_NAME } from "@/app/_data/site";

export const SHARE_IMAGE_SIZE = { width: 1200, height: 630 };

// The light theme's colors (globals.css), which this drawing can't read.
const BACKGROUND = "#f7f4ef";
const NAVY = "#17325f";
const LOGO_NAVY = "#1d3f7a";
const RAINDROP = "#46b5e8";

const PHOTO_SIZE = 320;

// The longest title that fits at the large size; longer ones are smaller.
const LONG_TITLE = 45;

function readFont(weight) {
  return readFile(
    path.join(process.cwd(), `src/app/_fonts/bitter-${weight}.ttf`),
  );
}

// `lines` is the title, each on a line of its own that wraps if it is long. `isLastUnderlined` draws the
// hero's line under the last one.
export async function shareImage(lines, { isLastUnderlined = false } = {}) {
  const [medium, bold, photo] = await Promise.all([
    readFont(500),
    readFont(700),
    readFile(path.join(process.cwd(), "public/images/mark-photo.png")),
  ]);
  const isLong = lines.some((line) => line.length > LONG_TITLE);

  return new ImageResponse(
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        padding: "56px 64px",
        background: BACKGROUND,
        color: NAVY,
        fontFamily: "Bitter",
        fontWeight: 500,
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: 710,
          height: "100%",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", fontSize: 34 }}>
          <svg
            width="77"
            height="70"
            viewBox="4 9 56 51"
            style={{ marginRight: 22 }}
          >
            {LOGO_BARS.map((bar) => (
              <path key={bar} d={bar} fill={LOGO_NAVY} />
            ))}
            <path d={LOGO_DROP} fill={RAINDROP} />
          </svg>
          {SITE_NAME}
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            fontSize: isLong ? 50 : 54,
            fontWeight: 700,
            lineHeight: 1.22,
          }}
        >
          {lines.map((line, index) => (
            <div
              key={line}
              style={{
                display: "flex",
                borderBottom:
                  isLastUnderlined && index === lines.length - 1
                    ? `6px solid ${RAINDROP}`
                    : "none",
              }}
            >
              {line}
            </div>
          ))}
        </div>
        <div style={{ display: "flex", fontSize: 32 }}>
          Mark Phinick • B2B Sales Coach
        </div>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element -- a drawing, not a page */}
      <img
        src={`data:image/png;base64,${photo.toString("base64")}`}
        width={PHOTO_SIZE}
        height={PHOTO_SIZE}
        alt=""
      />
    </div>,
    {
      ...SHARE_IMAGE_SIZE,
      fonts: [
        { name: "Bitter", data: medium, weight: 500 },
        { name: "Bitter", data: bold, weight: 700 },
      ],
    },
  );
}
