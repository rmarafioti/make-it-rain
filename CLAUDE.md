# CLAUDE.md — Let's Make It Rain

@docs/cms/client-website.md
@docs/site.md
@docs/brief.md
@docs/private/progress.md

## Project Overview

The new website for Mark Phinick, a B2B sales coach, rebuilt from his old Squarespace site at `https://www.letsmakeitrain.net`. `docs/brief.md` says what to build and in what order, and overrides this file where the two differ; if the brief and Rich disagree, Rich wins and the brief is updated. The old site is in `docs/source/`. Nothing is managed in the CMS yet: it is wired in as the last step, for the sections Mark chooses. Until then the site's content is in its code, and what follows about the CMS describes that last step.

**This repo is public.** The client's documents are in `.gitignore` and exist only on Rich's computer: `docs/private/` (the website review, search numbers, launch details, progress notes), `docs/brief.md`, `docs/audit.md` and `docs/source/`. They are never committed, or quoted in a committed file. What the client has decided, been asked or still has to send goes in those files, never in this one, a code comment, a commit message or a pull request.

The site owner manages part of the site's content in the 3D Web Dev Headless CMS. This site fetches that content from the CMS's public API and renders it. Everything else on the site (pages, layout, styling, its own images) lives in this repo.

- **The site owner** manages CMS content in the CMS dashboard (`https://3dwebdev.com/dashboard`). They never edit that content in this repo.
- **The CMS** stores the content, serves it from its public API, and calls this site's `POST /api/revalidate` whenever something changes.
- **This repo** renders that content statically and builds every other page of the site.

This site has no login, no database, no user accounts and no stored user data. Its connection to the CMS is specced in full in `docs/cms/` (the base, `client-website.md`, plus a doc per ability), and what is particular to this site in `docs/site.md`.

Production: this site runs on Vercel at `https://www.letsmakeitrain.net`. The CMS API runs at `https://api.3dwebdev.com`.

## Site Details

This site's details (URL, Vercel project, media and static folders, pages), the abilities it uses and its quirks are in `docs/site.md`.

## Tech Stack Summary

- Framework: Next.js (current stable, App Router) / JavaScript
- Rendering: static. Server Components by default; CMS content is fetched at build/regeneration time.
- CMS data: one `server-only` `cmsFetch()` plus a `getX()` function per resource, and `src/app/api/revalidate/route.js` for on-demand revalidation
- Contact form and newsletter: none. The template's are set aside in `src/_unused/`
- Images: `next/image`. CMS images come from this site's upload folder in 3DWD's Cloudinary account; the site's own images live in `public/images/`.
- Videos: the introduction is the site's own file in `public/videos/`, the others are on YouTube. `VideoPlayer.jsx` loads either only on click
- RSS feed: `/feed.xml`, kept with the CMS code, empty and not linked until the CMS is wired in
- Articles: Markdown files in `_data/articles/`, rendered with `react-markdown` and `remark-gfm` (tables) when the site is built
- Icons: `react-icons`
- Testing: Vitest
- Hosting: Vercel, in 3DWD's Vercel Pro team (Hobby is non-commercial only, and client sites pay a hosting fee)

## Project Architecture

```
root
├── src/
│   ├── _unused/                  *template files set aside until just before launch, then deleted (its README.md)
│   ├── test/
│   │   ├── setup.js              *stubs server-only; sets the HEADLESS_CMS_* and BUTTONDOWN_API_KEY vars to undefined before each test
│   │   └── helpers.js            *mockFetch (the only fake network) and other edge helpers
│   └── app/
│       ├── _components/          *all one-time and reusable components
│       │   ├── CurrentYear.jsx   *the footer's copyright year: the build year while hydrating, then the visitor's
│       │   ├── articles/         *ArticleList (the topic buttons and list, a Client Component), ArticleDate, AboutMark (the same few lines at the end of every article)
│       │   ├── landing/          *the landing page, one Server Component per section: Hero (its picture is RainLogo, the animated logo), Introduction (Mark's video), Proof, HowIHelp (with What working together looks like), Testimonials, Videos, SalesInsights, Book, MeetMark, LetsTalk
│       │   ├── layout/           *the design system's components: Section, Stack, MediaRow, SplitRow, BookingButton
│       │   ├── FaqList.jsx       *the FAQ page's questions, each opening its answer on a click
│       │   ├── HoldInPlace.jsx  *keeps a clicked FAQ question still while the answer above it closes (a Client Component)
│       │   ├── MarkdownText.jsx  *Markdown to elements, for the articles and the FAQ's answers
│       │   ├── PlayOnce.jsx     *plays the hero's animation on the first visit to the landing page only (a Client Component)
│       │   ├── QuestionBubbles.jsx *the FAQ page's large icon
│       │   ├── StructuredData.jsx *JSON-LD for search engines and AI tools
│       │   ├── ExternalLink.jsx  *a link to another website, in a new tab
│       │   └── VideoPlayer.jsx   *a video's picture that becomes the player on click: the site's own file or YouTube
│       ├── _data/
│       │   ├── articles.js       *every article, newest first (address, titles, description, date, topic), the topics, and the three on the landing page
│       │   ├── articles/         *each article's full text, <slug>.md, never reformatted
│       │   ├── faqs.js           *the FAQ page's questions and answers
│       │   ├── links.js          *the booking, FAQ, book, playlist and LinkedIn addresses, and the menu's links (navbar and footer)
│       │   ├── logoPaths.js      *the logo's shapes, for the navbar, the hero and the videos' play button
│       │   ├── photos.js         *the site's own images: Mark's photo, the book cover, the client logos
│       │   ├── testimonials.js   *the client testimonials
│       │   ├── videos.js         *the videos: the site's own introduction (INTRODUCTION) and the three on YouTube (VIDEOS)
│       │   ├── structuredData.js *who Mark is and what the business does, carried over from the old site, each article's, and the FAQ page's
│       │   └── site.js           *the site's name, description and production URL (layout metadata and the feed)
│       ├── _fonts/               *Bitter as .ttf files, with its license, for the share pictures only: pages get their fonts from next/font
│       ├── _hooks/
│       │   └── useCurrentSection.js *the id of the section in view, for the navbar's indicator line
│       ├── _layout/              *Navbar.jsx, Logo.jsx, NavIndicator.jsx (its sliding line), Footer.jsx and NavLink.jsx (their menu links)
│       ├── _lib/
│       │   ├── cmsFetch.js       *the only place the CMS API is called (server-only)
│       │   ├── getPosts.js       *scaffold element (with the feed): the posts list, as docs/cms/posts.md specs it
│       │   ├── readArticleText.js *an article's Markdown text, read at build time (server-only)
│       │   ├── relatedArticles.js *the two articles suggested at the end of an article
│       │   ├── shareImage.jsx    *draws the picture shown with a shared link: the logo, a title and Mark's photo (server-only)
│       │   └── buildFeed.js      *scaffold element: the posts as RSS 2.0, one teaser item per post, guid = the post's id
│       ├── _styling/             *all module.css files
│       ├── api/
│       │   └── revalidate/
│       │       └── route.js      *POST only: checks the webhook secret, expires the "cms" tag
│       ├── blog/
│       │   ├── page.js           *Sales Insights: every article
│       │   └── [slug]/page.js    *an article, one static page for each in articles.js
│       ├── enterprise-deal-coaching-faq/
│       │   └── page.js           *the FAQ page
│       ├── feed.xml/
│       │   └── route.js          *scaffold element: GET /feed.xml, static, refreshed with the "cms" tag
│       ├── icon.svg              *the browser tab's icon: the logo in white on a navy tile, drawn to line up with the pixels at 16px; favicon.ico is the same at 16, 32 and 48px
│       ├── icon1.png             *the icon at 192px, for Android and search results; apple-icon.png is the 180px one for iPhones
│       ├── globals.css           *global styling, the theme variables
│       ├── layout.js             *root layout (the fonts, Navbar, Footer, site-wide metadata)
│       ├── opengraph-image.js    *the picture shown with links to the landing page. blog/, blog/[slug]/ and the FAQ page have their own, each with its page's title
│       ├── not-found.js          *the page for an address that doesn't exist, with links back
│       ├── robots.js             */robots.txt
│       ├── sitemap.js            */sitemap.xml: the articles come from articles.js; add any other new page to its PATHS
│       └── page.js               *home page
├── public/                       *the site's own static files, its images in images/ and its video in videos/
├── docs/
│   ├── cms/                      *synced unchanged from client-kit, never edited here
│   ├── source/                   *gitignored: the old site, its text, HTML, images and files, never edited here
│   ├── private/                  *gitignored: the review, search numbers, launch details and progress notes
│   ├── brief.md                  *gitignored: what to build, in what order, and the decisions made
│   ├── audit.md                  *gitignored: how to check the finished site against the brief
│   └── site.md                   *this site's details, the abilities it uses, its quirks
├── .github/
│   └── workflows/
│       └── ci.yml                *copied unchanged from client-kit's templates/ci.yml: jobs cms (drift) and check (lint, Prettier check, test, build)
├── .env.example                  *the HEADLESS_CMS_* and BUTTONDOWN_API_KEY names, empty values
├── .gitignore                    *create-next-app's, plus !.env.example so the example is committed
├── .prettierignore               *docs/cms/ and the article texts, which npm run format leaves alone
├── .prettierrc
├── eslint.config.mjs             *ESLint (Next.js config), run with npm run lint
├── jsconfig.json                 *the `@/*` → `src/*` import alias
├── next.config.mjs               *images.remotePatterns: this site's CMS folders; the redirects from old addresses; the Server Action body limit (4mb, for the set-aside contact form)
├── vitest.config.mjs             *node environment, @ → src alias, setup file, mocks and stubs reset per test
├── AGENTS.md                     *Next.js agent notes, written and re-added by `next dev`
├── CLAUDE.md                     *project context, loaded automatically every session
└── README.md                     *human-facing overview and local setup
```

*Folders prefixed with an underscore are excluded from routing. Every tested file has its `*.test.js` next to it (see Unit Tests). A `getX()` in `_lib/` and the components that render it are added per ability, once the site uses one (Patterns and Preferences).

## The CMS Integration

`docs/cms/` is the source of truth for everything between this site and the CMS. Follow it exactly. `client-website.md` is the base (env vars, the API, `cmsFetch()`, images, the revalidate route, the Next.js version check, testing) and is imported above. Each ability has its own doc beside it (`posts.md`, `galleries.md`), read when the work touches that ability. `docs/site.md` says which abilities this site uses.

- **`docs/cms/` is synced from the client-kit repo and never edited here, not even a typo.** Every client website gets the same copy. Its facts come from the CMS backend's docs, and the backend's Documentation Sync keeps client-kit in step. If something in it looks wrong or out of date, tell Rich, and the backend session fixes it in client-kit.
- **Sync pull requests:** client-kit's Sync workflow opens a PR from `3dwd-sync[bot]` (branch `3dwd-sync/…`) whenever `docs/cms/` changes. Those PRs auto-merge once CI passes, once Rich turns that on. Every other PR waits for Rich.
- **CI** (`.github/workflows/ci.yml`) fails if `docs/cms/` differs from client-kit's main, or if a sync PR changes anything outside `docs/cms/`. While a sync PR is open, the drift check fails on other PRs until the sync merges.
- **A docs-only merge doesn't redeploy:** the Vercel project skips the build when only `docs/` changed.
- Before writing or changing any caching code, check the installed Next.js version as `docs/cms/client-website.md` → "Check the installed Next.js version" says. Read `AGENTS.md` (written by `next dev`) and the docs bundled in `node_modules/next/dist/docs/`, not memory. Next.js APIs change between versions.

## Project Setup

Set up once in the template, then kept by every repo made from it:

- **`.gitignore`:** create-next-app ignores `.env*`, which also hides `.env.example`. Add `!.env.example` so it is committed.
- **`.prettierignore`:** list `docs/cms/`, so `npm run format` never reformats the synced docs (any change there fails CI's drift check).
- **`vitest.config.mjs`:** the node environment, the setup file, `resolve.alias` for @ → `src` (Vitest doesn't read the `jsconfig.json` paths), and `mockReset`, `unstubEnvs` and `unstubGlobals` set to true.
- **`src/test/setup.js`:** stubs `server-only`, and sets the `HEADLESS_CMS_*` and `BUTTONDOWN_API_KEY` vars to undefined in a `beforeEach`, so a real key or secret can never reach a test.
- **`next.config.mjs`:** `images.remotePatterns` allows only this site's CMS folders (`docs/cms/client-website.md` → Images), the media folder still a `FILL:` marker until the CMS is wired in. `experimental.serverActions.bodySizeLimit` is for the set-aside contact form, and goes with it.
- **npm warning:** npm 11 may warn that `unrs-resolver` (from `eslint-config-next`) has an unapproved postinstall script. It's harmless: the platform binary installs as an optional dependency and lint runs fine.

## Standard on every site

Every 3D Web Dev client website has these, unless Rich says otherwise. This site has neither, by his decision (`docs/brief.md`, T1):

- **The accessibility menu:** set aside in `src/_unused/`. The theme follows the visitor's device: each colour that differs in the dark theme is written once, as `light-dark(<light>, <dark>)`, with no `prefers-color-scheme` blocks in a module, except the client logos' card, which needs padding as well as a color. Every rule that names a font uses `--displayFont` or `--bodyFont`. The global reduced-motion block in `globals.css` turns off every fade and slide.
- **The contact form:** visitors book a call instead.

## Design system

Rich's layout decisions, made in the edit and kept in one place, so every section follows them. When a section is edited, build it from these pieces. When Rich makes a new layout decision, add it here and to the shared code, not to one section. If a section needs something these rules don't allow, ask him first.

- **Where it lives:** the values are variables in `globals.css`, the shared classes are in `_styling/design_system.module.css`, and the components are in `_components/layout/`. `landing_page.module.css` holds only what a single section needs. No section sets its own width, gap or text size.
- **Width:** every section is a `Section`: one content width (`--contentWidth`, 900px), one left edge, and one space above and below its content (`--sectionSpace`: 5rem, 3.5rem at 950px and below), well above the space inside it. The first starts 3rem below the navbar.
- **The hero is the one exception to the width (Rich):** from 951px, it fills the screen but for the top of the video, and its text grows with the screen's width and height, from 18px to 28px. Its width, gaps, logo and photo are in `em` (`--logoWidth` and `--headlineStart` are registered lengths, so they are the same in every element), so everything grows together and the headline keeps its three lines. `--navHeight` is the navbar's height.
- **Backgrounds separate the sections (D7):** each section is a band across the whole screen, white and a warm off-white in turn, with no borders between them. The navbar and footer are off-white too, so an even band never touches them: keep an odd number of bands, or check both ends. The introduction video shares the hero's band, and Let's talk shares Meet Mark's (`isContinued`). On `/blog` each article is such a band, with `--rowGap` above and below, and the space under the last one is always white.
- **Line length:** running text (paragraphs, list items, captions) is never wider than `--textWidth`, about 80 characters (the brief's D6). The section keeps its width; only the text is narrower.
- **Spacing:** items in a section or a `Stack` are flush left, `--stackGap` (1rem) apart. Headings have no margins of their own, so they sit close to what follows.
- **The hero (Rich):** the headline leads, with the logo at its left, a little shorter than the headline and level with its underline, so the two read as one heading. Everything under it (the subheader, broken at its comma, Mark's small photo beside his introduction, and the booking button) starts at the logo's left edge. At 950px and below, the logo is on top instead, with "Let's Make It Rain" under it, and on a phone the paragraph flows around the photo.
- **The hero's animation (Rich):** rain draws the logo in about five seconds (`RainLogo.jsx`), only when a visitor first opens the page and not when they come back to it from another page (`PlayOnce.jsx`). The first drop spreads into a light blue line as wide as the bars, four more splash onto it, each splash different, the bars grow, and the last drop lands as the logo's. Beside the headline, the line then slides out from behind the bars, still as wide as they are, and grows into the underline of "Turn interest into revenue". At 950px and below, the line fades under the bars, the rain plays faster, and all the copy fades in once the logo is drawn, 2.5 seconds in, with its underline already there.
- **Bullets on the landing page (Rich)** are the logo's raindrop (`rain_list`). The articles keep plain ones.
- **An image beside its copy** is a `MediaRow`: the image 304px wide (the tall book cover 224px, and 160px on a phone), `--rowGap` (2rem) from the copy, centered on each other. Images switch sides down the page where two would otherwise stack on one side (`imageOnRight`): the book cover at the right, Mark's photo in Meet Mark at the left, the speech bubbles at the right. His photo in What working together looks like is at the right, cropped to a circle with the headshot's ring (`round_photo`). At 950px and below, the image goes on top, except in Meet Mark and What working together looks like, where the heading comes first (`headingFirst`).
- **Two parts side by side** are a `SplitRow`, as in Proof: the more important one first, with 60% of the width, `--splitGap` (4rem) apart, lined up at the top. Copy outranks what supports it. At 950px and below, the first goes on top.
- **On desktop, prefer a row to a plain stack** where a section has two parts that belong together: Rich wants the page to feel more dynamic there. It doesn't suit every section, so suggest it at each edit.
- **Articles share one layout** (Rich): an optional subtitle in italics, then the text, with sections as `##` and parts of a section as `###`, never a bold line as a heading or two headings in a row. Bold is for emphasis and labels. The page adds the title, the date, the booking button, About Mark Phinick and the related articles, so none of them is in the text file.
- **Fonts (Rich):** Bitter for `h1` to `h3`, bold (700), and for a subheader line that isn't a heading, medium (500), so it belongs with the heading above it. Libre Franklin is for everything else: regular (400), and semi-bold (600) for buttons, the menu, labels and the testimonials' strongest lines.
- **Text sizes (Rich):** headline (`h1`) 44px, section heading (`h2`) 32px, subheader (`h3`, or the `subheader` class on a line that isn't a heading) 23px, copy 18px (`--copySize`). They are set in `globals.css` as multiples of the copy. The headline stands well above the subheader, and the copy is not far below it. On a phone (667px and below) the headline shrinks with the screen so the hero keeps its three lines, and the headings under it are smaller too.
- **Light blue behind text:** a large icon in light blue sits behind the start or end of the words it goes with (the quotation marks, a rounded shape drawn for the site, the lightbulb, the speech bubbles), and the four questions are light blue bubbles. The lightbulb and the speech bubbles share one position (`icon_behind` in `design_system.module.css`): at the right, behind the ends of the first lines, the top level with the heading. On a phone (667px and below) the lightbulbs and the speech bubbles behind text are hidden on every page (Rich): there they distract from the words. The quotation marks and the four questions' bubbles stay. A section with no image gets one such icon, never one per item: Sales Insights has a lightbulb behind the end of its first article's title. The FAQ page has the speech bubbles with a question mark in the front one (`QuestionBubbles.jsx`), and `/blog` a lightbulb, both in the same position (Rich): the bubbles fade with the questions while one is open, and the topic buttons wrap before the lightbulb, or cover it on a narrow screen. No cards, except the one light gray card behind all the client logos in the dark theme (Rich), so their dark lettering shows. Every large icon and bubble in the sections is the same light blue (`--lightBlue`). The three small icons under What working together looks like are navy on the light theme, since the light blue blurs at that size, and the large icons' dark blue on the dark one (Rich). The positions depend on the font and text sizes, so check them again if those change.
- **Proof's two points (Rich)**, the win rate and Mark's 40+ years, are each one sentence that reads straight down, with its strongest words large on a line of their own (`proof_highlight`). Never split into columns, and no gray.
- **Videos:** the introduction has its own section under the hero, at the full content width. The other three are side by side, as the testimonials are, and stack at 950px and below. Their pictures are stills made from each video's own frames, cropped to match: the speaker close up, or two side by side with a thin white gap, and nobody behind the play button.
- **Pages don't fade in (Rich):** the text shows at once. Only the hero's copy waits, on narrow screens, for its animation.
- **Two buttons:** `BookingButton`, "Schedule a 30-Minute Call" ("Schedule a Call" in the navbar, which has no room for more, "Bring me the deal that's not moving" at the end of an article), the main one, and "Buy the Book" in the book section, an outline, so it comes second to it. Both are flush left with the copy, and on a phone (667px and below) as wide as the text. Every other action is a plain link.
- **The FAQ's questions (Rich):** one open at a time, and while one is, the others fade far back (never blurred, so they can still be read) and return on hover. A thin line in the large icon's light blue under each question (the phone menu's lines are the same), so it disappears into the icon where they cross, and a blue arrow at the right that turns over when it opens. The question turns blue on hover, and the whole row is clickable.
- **Navbar:** fixed and always in view, lifted off the page by a soft warm brown shadow (`--navShadow`) with no line under it (Rich), on one line, with "Schedule a Call" always showing: on desktop with the padding it has in the page and text the size of the links (Rich), in the phone bar the compact button. Links to a section scroll there smoothly, and on desktop only (Rich) a line slides under the link of the section in view (What working together looks like counts as How I Help, and Let's talk as Meet Mark; the hero, the introduction video and Proof mark none). A click on a link sends the line straight to its section, without stopping at those on the way. Below 1230px it becomes the phone bar.
- **The play button (Rich):** the logo's raindrop with a navy play icon in it, at the top right of every video's picture, so it never covers a face in the middle. It grows with the video, from 40px to 60px wide, and turns darker when the picture is pointed at.
- **Colors (Rich):** variables in `globals.css`, each with one job in both themes: `--heading` (navy: headings, subheaders, the small icons on the light theme, the site's name in the footer), `--action`, `--onAction` and `--actionHover` (the filled buttons and the chosen topic), `--link` (links, the footer's included, and Buy the Book's outline), `--lightBlue` (bubbles, large icons and the outlined buttons' hover), `--logoBars` (the logo's bars), `--raindrop` (the logo's drop, the hero's rain, the landing page's bullets, the videos' play button and the navbar's indicator line), `--quiet` (an article's date, which is also smaller than the copy and sits right above its title, so the title leads into the text (Rich)), `--bandBackground` (the warm off-white) and `--line`. Hover is always darker. No warm color on a button, and no gold icons: Rich turned both down.
- **Links:** in the copy and the footer, blue with a thin underline set a little below the words, thicker on hover. An article's title in a list is navy with no underline, and on hover turns blue as an underline grows under it from left to right (Rich): the "Read more →" under it, on the landing page and `/blog`, shows it is a link.
- **Buttons' look (Rich):** corners of 12px (`--buttonRadius`), to match the round shapes of the bubbles and icons, and lettering a little larger than the copy, except the compact ones and the navbar's. Their colors ease in and out on hover (0.3s). "Buy the Book" and the topic buttons on `/blog` share one style (`button_secondary`): a blue outline that fills with light blue on hover. The chosen topic is filled like the booking button.

## Set aside: `src/_unused/`

The template's accessibility menu, contact form, newsletter signup and scaffold elements (`featureOne` to `featureThree`, `FadeInSection`, `ResponsiveImage`, `ResponsiveThemeImage`, `usePhotoGallery`) are kept there, by Rich's decision, until feedback on the first version is in. They are deleted before launch. `src/_unused/README.md` says how to use one again and how to delete them all. Where this file still describes them (Unit Tests, for example), it means the copies there. The RSS feed (`feed.xml/route.js`, `_lib/buildFeed.js`, `_lib/getPosts.js`) is CMS code and stays in place.

## Anti-Patterns to Avoid

**Never call the CMS outside `cmsFetch()`:**
`_lib/cmsFetch.js` is the only place the CMS API is called. It adds the API key, the cache tags and the hourly fallback, unwraps `{ data }` and throws on errors. A second fetch to the CMS anywhere else would drift from those rules.

**Never expose a key or secret:**
`HEADLESS_CMS_API_KEY`, `HEADLESS_CMS_WEBHOOK_SECRET` and `BUTTONDOWN_API_KEY` are server-only. Never prefix them with `NEXT_PUBLIC_`, never read them in a Client Component, never commit them, never log them or an Authorization header.

**Never fetch CMS data from the browser:**
No `useEffect` or client-side hook that calls the CMS. `cmsFetch()` imports `server-only`, and only Server Components call the `getX()` functions. A browser fetch would expose the key and render the content after the page loads, which hurts SEO.

**A page must never quietly become dynamic:**
Fast static pages and SEO are why this site exists. Don't use `cookies()`, `headers()`, `searchParams`, `cache: "no-store"` or `dynamic = "force-dynamic"` on any page. After any change to one that renders CMS content, confirm in the `next build` output that the page is still ○ or ●, not ƒ.

**Never make a page a Client Component:**
Pages and layouts stay Server Components, so they can export `metadata` and call `getX()`. `"use client"` goes only on a small interactive island (the mobile menu, a video).

**Never render CMS text as HTML:**
A post paragraph's text is rendered through FormattedText (`docs/cms/posts.md`, Paragraph formatting), which builds `<b>`, `<i>` and `<a>` elements from its markup. All other CMS text is a plain React text node. Never use `dangerouslySetInnerHTML`.

**Never render an empty field:**
Optional CMS fields may be `null`. Skip them; never render "`null`" or an empty heading.

**Never hardcode CMS content:**
This applies only to content that has been moved to the CMS (`docs/brief.md`, The client portal): until then this site's content is in its code. Content the CMS manages comes only from the CMS. No sample posts, fallback copy or placeholder content for it in the repo. With nothing to show, render nothing or the site's chosen empty message.

**Never add a redirect in front of the stored URL:**
The CMS calls the exact URL it has stored. A www ↔ bare-domain redirect drops the Authorization header and breaks revalidation. Domain redirects are set up in Vercel only after checking that the stored URL is the one the site is served on.

**The revalidate route does one thing:**
Check the secret, expire the cms tag, respond. No other work, no logging of the request.

**Never make aesthetic styling decisions:**
No CSS frameworks, no component libraries, no color, font or spacing choices. Styling is owned entirely by Rich. The agent's only layout job is basic structural formatting (flexbox only) to keep content readable. The required styles are functional: `white-space: pre-line` on post paragraphs, so line breaks show; `max-width: 100%; height: auto` on CMS images, so a large photo never overflows its container; and links in post paragraphs keep the browser's underline.

## Patterns and Preferences

**One shared CMS fetch, one function per resource:**
`cmsFetch(path, { tag, empty, notFound })` in `_lib/cmsFetch.js`, exactly as `docs/cms/client-website.md` → Fetching CMS data specs it: empty when `HEADLESS_CMS_API_URL` is unset (so the template and a new site build before they are wired up), the Bearer key, `next: { tags: ["cms", tag], revalidate: 3600 }`, the `notFound` value on a 404 when given, a throw on any other non-2xx, and the unwrapped data.

Each CMS resource gets its own function in `_lib/`, named `getX`, which calls `cmsFetch` with its path, its own tag and its empty value. The template has only `getPosts`, as part of the RSS feed scaffold element: a `getX` is added only when the site uses that ability and an ability doc in `docs/cms/` specs it. Adding one is a new `getX` file, its rendering per its ability doc, its test, and an update to `docs/site.md`.

**Where CMS content renders is decided per client:**
On its own route or inside an existing page through a component in `_components/`. Either way it is a Server Component that calls `getX()`, and the page builds static. Record the choice in `docs/site.md`.

**`_hooks/` is for client-only UI:**
Hooks there handle browser interaction (a modal, a menu, scroll visibility) and never fetch CMS data.

**Server Components by default:**
Add `"use client"` only to a small interactive island. No Context or state library unless more than one component actually needs the value.

**Every image goes through `next/image`:**
CMS images use the `src`, `width`, `height` and `altText` the CMS sends (`alt={altText}`), styled `max-width: 100%; height: auto`. The site's own images live in `public/` or in its own Cloudinary folder (`docs/site.md`), and also carry real `width`, `height` and alt.

**The site's own data:**
Data the site uses that isn't CMS content (a list of its own photos, for example) lives in `_data/`.

**Every page has metadata:**
Each page exports metadata with at least a title and description, since search is the reason the site is static.

**Saving notes:**
When Rich asks to save or remember something, write it into the most fitting project md file (`CLAUDE.md`, `docs/site.md` or `README.md`, never `docs/cms/`), not only into private memory, so it survives a context clear. In plan mode, where only the plan file can be edited, put the doc edit in the plan.

**In-line comments:**
Keep all code readable and explicit. Comments explain the logic in more abstract code, and every comment must be validated and true. Each file has a header comment explaining its purpose.

## Out of Scope (do not build)

- Anything that writes to the CMS: no admin pages or editing of CMS content. The site owner uses the CMS dashboard. The contact form is the one form that sends to the CMS: its message, which the CMS saves and emails to the site owners (`docs/cms/contact.md`).
- Any CMS endpoint not specced in `docs/cms/`.
- Login, user accounts, a database, or storing any visitor data.
- A page per CMS post, until the last step. The 25 old articles do get a page each, in the site's code (`docs/brief.md`, Articles).

## Code Style

Formatting is Prettier with default settings (`.prettierrc`), run before every commit (`npm run format`), plus `npm run lint` clean.

- **File naming:** components in PascalCase.jsx (`ContactForm.jsx`), hooks in camelCase.js prefixed with use (`useModal.js`), CSS modules in snake_case (`contact_form.module.css`), everything else camelCase.js (`cmsFetch.js`).
- **File shape, top to bottom:** header comment → `"use client"` or `"use server"` if needed → imports (React, then Next, then third-party, then local, then styles) → module constants (`UPPER_SNAKE`) → helpers → the main export. Inside a component: hooks and state → derived values → handlers → JSX.
- **Exports:** components and pages use `export default function Name`. Hooks and lib functions are named exports (`export function useModal`, `export async function sendContactMessage`).
- **Functions:** function declarations for components, hooks and helpers. Arrows only inline (callbacks, `.map`).
- **Naming:** CMS fetchers are `getX`. Booleans read as questions (`isOpen`, `hasPosts`). Use the vocabulary of `docs/cms/` (post, body, paragraph, image, link, gallery), not synonyms.
- **Control flow:** early returns over nested if/else. No nested ternaries in JSX.
- **Quotes:** Prettier's defaults (double quotes). The `docs/cms/` snippets already use them, so a copied snippet doesn't change on `npm run format`.

## Code Review

A review is read-only. It produces findings; it never edits code. Fixes are their own task: plan in plan mode, Rich approves, build, verify, PR.

### Checklist

1. **Style is consistent** with Code Style above. If two files do the same thing two ways and neither is documented, raise it as a decision.
2. **No dead code:** unused imports, components, hooks, files, env vars, commented-out code. In the template, the Scaffold elements are exempt; here, `src/_unused/` is exempt until it is deleted before launch.
3. **Explicit, then DRY:** extract on the third copy, or the second when the copies could drift.
4. **Comments are necessary and true**, and every file keeps an accurate header comment.
5. **Docs match code:** the architecture tree, `docs/site.md`, Progress, `README.md` and `.env.example` describe what is in the repo.
6. **The integration still matches `docs/cms/`:** run the "Done when" list of `client-website.md` and of each ability doc this site uses against the code.
7. **The Anti-Patterns still hold:** `cmsFetch` only, secrets server-only, no browser fetch or browser email, static pages, no HTML injection, no empty fields, no hardcoded content, no aesthetic styling.
8. **Every state renders:** for CMS content, nothing returned, optional fields empty, and each content case its ability doc lists; for the contact form, a field missing, a bad email, a send failure and a success; the landing page on a light and a dark system.
9. **Tooling is clean:** `npm test`, `npm run lint`, `npm run format` (no diff) and `npm run build` pass, with every page static, and the PR's CI (cms and check, which runs lint, the Prettier check, the tests and the build) is green.

### Output

Findings as a list, most important first. Each has: file and line, checklist item, what's wrong, proposed fix, and type: **bug**, **cleanup** or **doc**. Anything that needs Rich's style or spec call is marked **decision**, with no fix proposed until he decides.

## Unit Tests

Vitest, node environment. `npm test` runs the suite once; `npm run test:watch` while working. A failing test blocks a commit the same as a failing build.

### What is tested

The boundaries, where a mistake breaks the site silently or leaks a secret:

- **`cmsFetch()`:** returns empty when `HEADLESS_CMS_API_URL` is unset, without calling fetch; sends `GET {url}{path}` with `Authorization: Bearer <key>`; passes `next: { tags: ["cms", tag], revalidate: 3600 }`; returns the unwrapped data; returns the `notFound` value on a `404` when one is given, and throws on a `404` when none is; throws on a non-2xx response (`401`, `429`, `500`).
- **Each `getX()`:** one test of its wiring: the path, its tag and its empty value.
- **The revalidate route:** `401` with the documented body for a missing header, a wrong secret, and an unset `HEADLESS_CMS_WEBHOOK_SECRET`; `200` and the cms tag expired for the right secret. For the unset-secret case, send a full `Bearer <secret>`, not `"Bearer "` with nothing after it: header values are trimmed, so it arrives as `"Bearer"` and fails on length alone, and the test would pass even with the guard deleted.
- **`sendContactMessage()`:** a filled honeypot answers as sent without calling fetch; refuses a missing field or a bad email without calling fetch; sends one request to the CMS's contact route with the key, the CSRF header and the message's fields and photos; maps a 400's `fields` onto the form's fields; reports a failure on any other error or a network failure, without logging the key or the message.
- **`accessSettings`:** the defaults when nothing is saved, the value isn't JSON or a setting is invalid; valid saved settings come back; a throwing `getItem` and a `localStorage` getter that throws a SecurityError give the defaults, and save and clear don't throw.
- **`shrinkPhoto`:** `scaledSize` keeps the long side at most 1600 px and never scales up.
- **The photo picker:** turns off at 3 photos, and the added photos are sent with the form.
- **The contact form's success modal** renders after a successful send.
- **`buildFeed()`:** a valid feed for zero, one and several posts (order kept); the guid is the post's id, not a permalink; characters in a header are escaped; a null header or subHeader is left out; a post without a postDate is dated by its createdAt.
- **The article data (`articles.js`):** 25 articles, newest first, each with a text file and a topic, and the three featured ones exist.
- **`relatedArticles()`:** two others on the same topic for every article, leaving out one the text already links to.
- **`faqStructuredData()`:** every question in order, with no Markdown left in the answers.
- **`subscribeToNewsletter()`:** a filled honeypot reports success without calling fetch; a bad email is refused without calling fetch; sends one request to the vendor with the email and the visitor's IP; reports a failure when the vendor answers with an error, without logging.
- **A bug that was fixed:** write the failing test first, then fix the code, so it can't come back.

Don't write a test for: static markup, styling, metadata, a constant, or Next.js behaviour itself. Rendering is checked by hand (see Manual testing).

### The pattern every test follows

- **Location and naming:** the test sits next to the file it tests (`cmsFetch.test.js`, `route.test.js`). Shared support lives in `src/test/`. One describe per unit; each it reads as a behaviour sentence: `it("throws when the CMS returns 401")`.
- **Arrange → Act → Assert,** separated by a blank line. One behaviour per test.
- **Test behaviour, not implementation:** assert on what was sent (URL, headers, body, next options) and what came back, or on the route's response, never on internals.
- **Mock only the edges:**
  - The network, through `mockFetch` in `src/test/helpers.js`, which replaces the global fetch. No test calls the real CMS or the real email service.
  - `revalidateTag` from `next/cache` (`vi.mock`), to assert which tag was expired.
  - `server-only`, stubbed in `src/test/setup.js`, because it throws outside a Next.js server build.
  - Env vars with `vi.stubEnv`, never real values. A real key or secret never appears in a test.
  - Nothing else in our own code is mocked.
- **Responses come from the contract:** CMS mock bodies use the shapes and messages in `docs/cms/`, copied word for word.
- **Independent:** mocks and stubbed env vars reset after each test (`vitest.config.mjs`). Tests pass in any order and alone.
- **No snapshots.**
- **Same rules as the rest of the code:** Code Style and Code Review apply to test files too.

### Manual testing

Rendering and the live loop are tested by hand, as the Testing sections of `docs/cms/client-website.md` and each ability doc describe: local rendering against the CMS backend on port 4000, a static `next build`, and a wrong-secret `401` on the deployed route. The CMS operator then runs the webhook and live-update tests from the backend repo. Before the CMS is wired up, the site still builds and renders with no CMS content, since `cmsFetch()` returns empty while `HEADLESS_CMS_API_URL` is unset.

Content created in the CMS for testing belongs to the CMS database. List everything a test created so Rich can have the backend session delete it.

## Workflow Checklist

- Branch from an up-to-date main
- Check the relevant spec (`docs/cms/client-website.md` plus the ability's doc for anything touching CMS content, and `docs/site.md`)
- Create a plan in plan mode (EnterPlanMode / ExitPlanMode), never as a chat message
- On approval, build
- Checks after building:
  - Self-review the diff against Code Review → Checklist
  - `npm test` green; new or changed boundary code has tests per Unit Tests
  - `npm run lint`, `npm run format` and `npm run build` are clean, and every page builds as static
  - Every CMS call goes through `cmsFetch()`
  - No secret is `NEXT_PUBLIC_`, committed, logged or read in a Client Component
  - No aesthetic styling added
  - Verified in the browser (`npm run dev`, then `next start` after a build)
  - Test content listed for deletion
- Only commit once the code is reviewed and approved and every check is green
- Commit, push and open a PR; the PR's CI (cms and check) must be green, then Rich merges it on GitHub

When Rich says to commit, first update `docs/private/progress.md` to describe the state after the PR merges, on the same branch. After a merge Rich runs `/clear`, so the next task starts from this file and `docs/` alone. Anything worth keeping must be written here first.

## Progress

In `docs/private/progress.md`, imported at the top of this file and never committed: what is done, what is next and what waits on the client.

## Plan Authoring

When in plan mode, write the plan to be legible cold, understandable by someone who never saw the conversation that produced it. State what's being built, which files will be touched, and why this approach was chosen. Spell out what "same pattern as before" or "as discussed" means instead of writing it.

## Delegating to Subagents

Use subagents for research, exploration and investigation for a plan, and for completing smaller tasks.
