# Let's Make It Rain: this site

Everything particular to this website. The shared CMS docs in `docs/cms/` are synced unchanged from the client-kit repo and never edited here. Where they say "recorded in `docs/site.md`", the value is below.

## Site Details

| Detail              | Value                                                                                                                                                                                                                                                           |
| ------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Website name        | Let's Make It Rain                                                                                                                                                                                                                                              |
| Production URL      | `https://www.letsmakeitrain.net`: the exact URL stored in the CMS, no redirect                                                                                                                                                                                  |
| Vercel project      | <!-- FILL: the project name -->, in 3DWD's Vercel Pro team                                                                                                                                                                                                      |
| CMS media folder    | <!-- FILL: `media_folder` -->: this site's upload folder in 3DWD's Cloudinary account, given by the CMS                                                                                                                                                         |
| Static image folder | `public/images/`, listed in `_data/photos.js`                                                                                                                                                                                                                   |
| Pages               | `/`: the landing page, one component per section. `/blog`: every article, with topic buttons. `/blog/<slug>`: the 25 articles, from `_data/articles.js` and `_data/articles/<slug>.md`. `/enterprise-deal-coaching-faq`: the 14 questions, from `_data/faqs.js` |
| Newsletter          | None. The RSS feed (`/feed.xml`) is kept with the CMS code, with the post path `/blog`                                                                                                                                                                          |
| Contact form        | None: visitors book a call at `https://calendly.com/mphinick/30min`                                                                                                                                                                                             |

`next/image` loads only from `3dwd/<media_folder>/` (production uploads), `3dwd-dev/<media_folder>/` (local uploads) and YouTube's thumbnails (`i.ytimg.com`), set in `next.config.mjs`.

## Abilities this site uses

None yet. The CMS is wired in last, for the sections the site owner chooses.

## Quirks

- Locally, the CMS sends its revalidate call to the stored production URL, not to this machine. After a dashboard change, POST to `localhost:<port>/api/revalidate` by hand (with the local webhook secret) to see it.
- Each CMS environment issues its own API key and webhook secret, so the local ones never work on staging or production. Production's are in 3DWD's password manager.

- `/feed.xml` is empty until the CMS is wired in, so the layout doesn't link to it. If posts are connected, add `alternates.types["application/rss+xml"]` back to the metadata in `layout.js`.
