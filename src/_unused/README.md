# Set aside, not used

Template files this site doesn't use. Rich decided to keep them until feedback on the first version is in, then delete them before launch. Nothing in `src/app/` imports from here, and the pages here have no address on the site.

- **Contact form:** `ContactForm`, `FormModal`, `PhotoPicker`, `useModal`, `sendContactMessage`, `validateContactMessage`, `shrinkPhoto`, `isEmail`
- **Newsletter:** `NewsletterForm`, `subscribeToNewsletter` (uses `isEmail` and the contact form's styles)
- **Accessibility menu:** `accessibility/` (`AccessMenu`, `Toggle`), `useAccessSettings`, `accessSettings`, `access_menu.module.css`, `toggle.module.css`, `public/applyAccessSettings.js`. Using it again also needs its parts of `layout.js`, `globals.css` (the `data-` rules and `--textScale`, which the contact form's styles use too) and `navbar.module.css`: they are in commit 443de65
- **Scaffold:** `featureOne` to `featureThree`, `FadeInSection` (with `useVisibility` and `_styling/fade_in_section.css`), `ResponsiveImage`, `ResponsiveThemeImage`, `usePhotoGallery`, `_data/photos.js`, `placeholders/`

**To use one again:** move it to the same subfolder of `src/app/` (placeholder images to `public/placeholders/`) and change `@/_unused/` to `@/app/` in its imports.

**To delete them all:** delete this folder, then what only it needs: `@testing-library/react` and `@testing-library/dom` in `package.json`, `BUTTONDOWN_API_KEY` in `.env.example` and `src/test/setup.js`, `experimental.serverActions` in `next.config.mjs`, and the global `form` rules in `src/app/globals.css`. `jsdom` stays: `buildFeed.test.js` uses it.
