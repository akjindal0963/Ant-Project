# A1 Termite & Pest Control — Project Context

## Project summary

Responsive Angular demo website for A1 Termite & Pest Control, focused on Melbourne homes and businesses. The visual system follows the supplied reference: charcoal navigation and CTA sections, white and cool-gray content, and electric-blue actions. The Services directory covers 23 content-master service topics, with a service areas hub and five individual western-suburb pages.

## Implemented

- Angular 17 standalone application with lazy-loaded routes.
- Shared responsive header, footer and quote navigation across Home, Ant Control, the Services directory, service detail pages and service area pages.
- The header links directly to Home and Residential. Services, Locations, Commercial and Resources open menus. The pages in the last two are listed in `src/app/site-layout/menu-pages.ts`.
- Home page includes the house model, the licence card, eight services with pest drawings, the suburb search with its map, process steps, commercial industries, prices, FAQs and the quote form.
- Service area hub at `/service-areas` links to Melton, Caroline Springs, Tarneit, Truganina and Werribee. Pages ask customers to confirm address-level availability; no local reviews or completed-job claims are invented.
- Ant Control page at `/services/ant-control` includes a compact hero, CSS ant illustration, treatment process, species cards, FAQs and quote form.
- Quote links target the relevant page's form. The ant hero quote action scrolls to `#ant-quote` with sticky-header offset.
- Phone links use `tel:+61406161308` so tapping them on a phone opens the dialer. Mobile footer phone is left-aligned across the footer width.
- Responsive layouts constrain service cards, forms and sections to the viewport and use compact mobile process cards.
- Latest CSS refinement pass consolidated responsive rules into ordered breakpoint groups and removed obsolete styles from earlier header/footer and dropdown iterations.
- Tablet navigation (761–960px) uses a dedicated two-row layout, with matching scroll offset for anchored sections.
- Every service has its own pest drawing in `src/assets/pests.svg`, named after the service's address (`pests.svg#ant-control`). Keyboard focus indicators are visible everywhere.
- The suburb search takes a suburb or a postcode on every page that has it, and in the header's Locations menu and phone search. A postcode lists every serviced suburb in it.
- Reduced-motion preferences are respected by anchor scrolling and by page transitions/animations.
- Latest iPhone Pro Max refinement reduced the Ant Control hero headline and centered/grouped the mobile navigation links.
- Main headings on Home and Ant Control now use a slightly more restrained responsive scale. The Home mobile contact headline stays around 30–32px for a modest reduction while preserving its hierarchy.
- The quote forms send enquiries to `https://a1termiteandpestcontrol.com.au/api/contact`, a Cloudflare Worker. Its code is `src/worker.ts`, and it emails each enquiry through Resend to the addresses in `RECIPIENTS`. The visitor's email address is optional. When the Worker refuses a field, the form shows its reason.
- Reference palette: charcoal `#20252b`, electric blue `#1d5fe4`, white `#ffffff`, and cool gray `#f3f5f7` / `#d8dee5`.
- Existing Home photography is displayed without the previous blue tint or image filters.

## Architecture

- The build writes every page out as finished HTML (`main.server.ts`, `prerender` in `angular.json`), so search engines and ad checks can read it without running the app. In the browser `src/main.ts` starts the app, which takes that HTML over. Both use `src/app/app.config.ts`.
- Code that needs `window` or `document` must be skipped while the build draws the pages. `SiteLayoutComponent` shows the pattern (`inBrowser`).
- `tools/page-list.mjs` runs before `npm run build`. It reads the list of pages from the app and writes `prerender-routes.txt`, `_redirects` and `sitemap.xml`. Change the script, not those files.
- `src/app/page-head.service.ts` sets each page's title, description and official address.
- `src/app/app.component.ts` hosts the root router outlet.
- `src/app/app.routes.ts` mounts `SiteLayoutComponent` as the parent route. Home, Ant Control, the Services directory, shared service detail page and service area hub/detail pages are lazy-loaded child routes.
- `src/app/site-layout/` owns the shared header, router outlet, footer and route-aware header quote link.
- `src/app/home/` contains the Home component and its page-specific HTML/SCSS/TypeScript.
- `src/app/ant-page/` contains the Ant Control component and its page-specific HTML/SCSS/TypeScript.
- `src/app/services/` contains the grouped Services directory. `src/app/service-page/` contains a reusable detail page and service content for 23 services.
- `src/app/locations/` contains the suburb page template and the text of 33 suburb pages. Suburbs share a property type (apartments, gardens, estates or industrial), and each adds its own details.
- `src/legacy-routes/` holds two files the script writes: `_redirects`, which tells Cloudflare what to answer at each address, old Wix ones included, and `sitemap.xml`.
- `src/app/page-content/` holds the text of all other content pages, one file per page in `pages/`, and the components that lay it out. In that text a link is written `[label](/path)` and bold is `**text**`. To add a page, create its file, list it in `page-loaders.ts` and run `npm run build`.
- `src/app/page-content/serviced-suburbs.ts` lists the 555 suburb names A1 services with their postcodes and places on the map. To add one, add a line. It loads only when someone searches. `suburb-search.ts` holds the matching rules, `suburb-checker.component.*` the search, and `coverage-map.component.*` the map, which also opens each suburb page.
- `tools/suburb-map.mjs` also runs before `npm run build` and draws `src/assets/melbourne-suburbs.svg` from that list.
- `src/app/business-details.ts` holds the pest control licence number and the ABN. `src/app/certifications/` shows them on the home, About, Residential and Commercial pages, and the footer shows them everywhere.
- `src/styles.css` holds the design system every page shares: colours and fonts, buttons (`.button`), text links, section spacing, side-by-side texts (`.entries`), step lists (`.rows`), questions (`.faq`), forms (`.quote-form`), page openings (`.page-hero`) and page text with its title on the left (`.page-section`). Component styles add only what is special to them.
- `ant-page`, `service-page` (except `service-list.ts`) and `locations-index` are no longer shown anywhere and do not follow the current design.
- `src/assets/technician-inspection.png`, `src/assets/home-interior.jpg` and `src/assets/home-living.jpg` are local Home image assets. The hero uses the natural-color technician inspection photo; the residential advice section uses the natural-color home photo. Angular copies `src/assets` to the build output via `angular.json`.

## Files created or modified

### Angular app/configuration

- `package.json`, `package-lock.json`
- `angular.json`, `tsconfig.json`, `tsconfig.app.json`
- `src/index.html`, `src/main.ts`, `src/styles.css`
- `src/app/app.component.ts`, `src/app/app.routes.ts`

### Shared shell and pages

- `src/app/site-layout/site-layout.component.ts`
- `src/app/site-layout/site-layout.component.html`
- `src/app/site-layout/site-layout.component.scss`
- `src/app/home/home.component.ts`
- `src/app/home/home.component.html`
- `src/app/home/home.component.scss`
- `src/app/ant-page/ant-page.component.ts`
- `src/app/ant-page/ant-page.component.html`
- `src/app/ant-page/ant-page.component.scss`
- `src/app/services/services-index.component.ts`, `.html`, `.scss`
- `src/app/service-page/service-page.component.ts`, `.html`, `.scss`
- `src/app/service-page/service-pages.data.ts`
- `src/app/locations/` suburb area data and page components
- `src/app/info-pages/` about, pricing, contact, privacy, terms and custom not found pages
- `brand-spec.md` reference palette and content constraints

### Local assets and supplied references

- `src/assets/technician-inspection.png`, `src/assets/home-interior.jpg`, `src/assets/home-living.jpg`
- Original reference and review screenshots are in the project root; keep them as references.

## Decisions and instructions to preserve

- Use the charcoal, white, cool-gray and electric-blue palette defined by tokens in `src/styles.css`. Keep the existing Marcellus/Jost typography.
- Headings use Marcellus; body text, UI and every numeral use Jost. Marcellus has old-style figures, so a "1" reads as "I" (A1, $180, phone numbers). The font rule in `src/styles.css` leaves the numerals out of Marcellus, so this happens by itself.
- Keep Services, Locations, Commercial and Resources as menus in the header, in one shared style.
- Keep one shared header/footer across all routes.
- Keep Home as the main landing page, Ant Control as its dedicated page and all other service pages discoverable from `/services`.
- Prioritize mobile usability and fit all content to device width. Check navigation, cards, forms, and the footer at narrow widths.
- Keep the visual style simple and professional. The user initially requested no animations; do not add decorative motion.
- **Nothing that looks AI-made (user, 25 December 2026).** No small capital labels or lines around headings, no arrows, icons or emoji inside buttons and links, no 01/02/03 numbering, no ticks, middle dots or long dashes in the text, no rounded card boxes with soft shadows, no gradients, and no headings with one coloured word. Structure comes from type, space, photos and the pest drawings. Headings use sentence-style capitals and no full stop.
- **Never say how many areas have a page.** A1 services more suburbs than the ones listed, and a number suggests otherwise. The search comes first, and a list of suburb pages says the rest of metropolitan Melbourne is serviced too.
- The quote forms ask for the "Address of site" and offer Residential, Commercial, Rental or Other as the property type.
- The footer lists its links in columns, each title above its own links.
- Use the existing call number `0406 161 308` with international dial target `+61406161308`.
- Quote forms remain preview-only until a real submission destination is supplied.
- The suburb pages follow the initial locations prioritized in `deep-research-report.md`; confirm actual coverage before publishing and add genuine local proof when available.
- Preserve existing information when editing project notes. At the time of this context save, no prior `PROJECT_CONTEXT.md` or `TASKS.md` existed.

## Current status, pending work, and known issues

- The latest charcoal, white and electric-blue theme and location pages have not been visually reviewed at desktop and mobile widths.
- This update did not run a build or tests.
- The earlier Home and Ant layouts were reviewed at desktop, tablet and mobile widths before the current service expansion; review the expanded pages at narrow widths before launch.
- This repository holds no deployment settings for the enquiry Worker. After changing `src/worker.ts`, check that the version in Cloudflare matches it, then send one real test enquiry.
- Page wording follows the Wix reference site (see the December 2026 update in `CONTENT_AUDIT.md`, which also lists what was changed for launch). Confirm business-specific authorisations and service scope before publishing specialist service claims.
- Confirm whether the supplied phone, starting price ($180), service coverage, and appointment wording are approved client details.
- Review final mobile screenshots on a real device or browser emulator after future CSS edits. Several layout refinements were made from full-page iPhone screenshots.
- The project does not yet include deployment configuration.
- The privacy policy is at `/privacy-policy`. Meta lead forms link to it, so keep that address. Update the text and its date whenever the business changes how it handles personal information.

## Exact next steps

1. Review `/`, `/services`, `/services/ant-control` and representative service detail routes at desktop, tablet and mobile widths.
2. Check that the enquiry Worker in Cloudflare matches `src/worker.ts`, then send one real test enquiry.
3. Confirm business contact details, pricing, service availability and specialist authorisations before publishing.
4. Add other non-service pages from the content master only when requested, then confirm privacy details and image attribution before deployment.
