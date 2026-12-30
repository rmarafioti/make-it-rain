// The videos on the landing page, with the old site's titles and descriptions word for word. The first is
// the old introduction video, which had no caption: its title is its YouTube title (hdRsbd--TMQ). The
// site plays its own copy of it, cut from Mark's file, with a frame of it as the picture. The others
// are YouTube ids, and `thumbnail` is the largest widescreen picture YouTube has: not every video has
// every size. A video with no description leaves it out.
export const VIDEOS = [
  {
    title: "Turn Interest Into Revenue",
    file: "/videos/turn-interest-into-revenue.mp4",
    picture: "/images/introduction-mark.jpg",
  },
  {
    id: "eMlyNlVGGgE",
    title: "What does working on a live deal together look like?",
    description:
      "Jeff Yoshimura and I discuss how I help reps challenge assumptions, identify blind spots and decide what to do next on the opportunities that matter.",
    thumbnail: "maxresdefault",
  },
  {
    id: "u0ewvI_rzhQ",
    title: "A client’s perspective: helping complex deals move forward",
    description:
      "Tony Aurigemma describes working with me at Anomali and helping sellers connect their technology to what clients want to accomplish.",
    thumbnail: "hqdefault",
  },
];
