# Let's Make It Rain

The website of Mark Phinick, a B2B sales coach: a static Next.js site, made from the 3D Web Dev client website template. It will show the content Mark chooses to manage in the 3D Web Dev Headless CMS, wired in as the last step.

## Local setup

Requires Node 24.

```sh
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
```

The site builds and renders with an empty `.env.local`: with `HEADLESS_CMS_API_URL` unset, CMS content is simply empty. All the variables are server-only (`.env.example` lists them).

## Scripts

| Script                            | What it does                      |
| --------------------------------- | --------------------------------- |
| `npm run dev`                     | Development server                |
| `npm run build` / `npm start`     | Production build, and serve it    |
| `npm test` / `npm run test:watch` | Unit tests (Vitest)               |
| `npm run lint`                    | ESLint                            |
| `npm run format`                  | Prettier, run before every commit |

CI (`.github/workflows/ci.yml`) runs lint, the Prettier check, the tests and the build, and checks that `docs/cms/` matches client-kit.

## Docs

- `CLAUDE.md`: architecture, conventions, testing and the review checklist.
- `docs/cms/`: how the site talks to the CMS. Synced from client-kit; never edited here.
- `docs/site.md`: this site's details, the abilities it uses and its quirks.
- The brief, the audit checklist and the old site are kept outside this repo.
- `src/_unused/README.md`: template files set aside until just before launch.
