# A1 Termite & Pest Control — Project Context

## Project summary

Responsive Angular demo website for A1 Termite & Pest Control, focused on Melbourne homes and businesses. The Home and Ant Control designs are retained, with a charcoal-blue palette and a Services directory covering 23 content-master service topics.

## Implemented

- Angular 17 standalone application with lazy-loaded routes.
- Shared responsive header, footer and quote navigation across Home, Ant Control, the Services directory and all service detail pages.
- Header links directly to Home, the Services directory, Residential and Commercial pages. There is no Services dropdown.
- Home page includes responsive hero and local interior photography, service cards, process steps, residential/commercial information, and quote form.
- Ant Control page at `/services/ant-control` includes a compact hero, CSS ant illustration, treatment process, species cards, FAQs and quote form.
- Quote links target the relevant page's form. The ant hero quote action scrolls to `#ant-quote` with sticky-header offset.
- Phone links use `tel:+61406161308` so tapping them on a phone opens the dialer. Mobile footer phone is left-aligned across the footer width.
- Responsive layouts constrain service cards, forms and sections to the viewport and use compact mobile process cards.
- Latest CSS refinement pass consolidated responsive rules into ordered breakpoint groups and removed obsolete styles from earlier header/footer and dropdown iterations.
- Tablet navigation (761–960px) uses a dedicated two-row layout, with matching scroll offset for anchored sections.
- Service cards use custom inline SVG icons and blue-gray badges; global keyboard focus indicators are visible.
- Reduced-motion preferences are respected by anchor scrolling and by page transitions/animations.
- Latest iPhone Pro Max refinement reduced the Ant Control hero headline and centered/grouped the mobile navigation links.
- Main headings on Home and Ant Control now use a slightly more restrained responsive scale. The Home mobile contact headline stays around 30–32px for a modest reduction while preserving its hierarchy.
- Quote forms are preview-only and do not send or store enquiries. The pages direct visitors to call until an enquiry endpoint is connected.
- Charcoal-blue palette update: the existing page layout and typography remain in place, with warm, green and lavender accents replaced by charcoal, slate and pale blue-gray tones.

## Architecture

- `src/main.ts` bootstraps `AppComponent`, configures `provideRouter`, and enables anchor scrolling and scroll restoration.
- `src/app/app.component.ts` hosts the root router outlet.
- `src/app/app.routes.ts` mounts `SiteLayoutComponent` as the parent route. Home, Ant Control, the Services directory and the shared service detail page are lazy-loaded child routes.
- `src/app/site-layout/` owns the shared header, router outlet, footer and route-aware header quote link.
- `src/app/home/` contains the Home component and its page-specific HTML/SCSS/TypeScript.
- `src/app/ant-page/` contains the Ant Control component and its page-specific HTML/SCSS/TypeScript.
- `src/app/services/` contains the grouped Services directory. `src/app/service-page/` contains a reusable detail page and service content for 23 services.
- `src/styles.css` contains the shared design tokens (colours, gradients and font stacks as CSS custom properties) plus global reset, typography and overflow rules. Component styles are in SCSS files and use those tokens.
- The latest visual refinement touched `src/app/home/home.component.scss`, `src/app/ant-page/ant-page.component.scss`, `src/app/site-layout/site-layout.component.scss` and `src/styles.css`.
- `src/assets/home-interior.jpg` and `src/assets/home-living.jpg` are local image assets used on Home. Angular copies `src/assets` to the build output via `angular.json`.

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

### Local assets and supplied references

- `src/assets/home-interior.jpg`, `src/assets/home-living.jpg`
- Original reference and review screenshots are in the project root; keep them as references.

## Decisions and instructions to preserve

- Use the charcoal-blue palette defined by the tokens in `src/styles.css`. Keep the existing visual structure and Marcellus/Jost typography.
- Headings use Marcellus; body text, UI and every numeral use Jost. Marcellus has old-style figures, so a "1" reads as "I" (A1, $180, phone numbers).
- Keep Services as a direct link to `/services`; do not add a dropdown.
- Keep one shared header/footer across all routes.
- Keep Home as the main landing page, Ant Control as its dedicated page and all other service pages discoverable from `/services`.
- Prioritize mobile usability and fit all content to device width. Check navigation, cards, forms, and the footer at narrow widths.
- Keep the visual style simple and professional. The user initially requested no animations; do not add decorative motion.
- Use the existing call number `0406 161 308` with international dial target `+61406161308`.
- Quote forms remain preview-only until a real submission destination is supplied.
- Preserve existing information when editing project notes. At the time of this context save, no prior `PROJECT_CONTEXT.md` or `TASKS.md` existed.

## Current status, pending work, and known issues

- The charcoal-blue service expansion has not been built or visually reviewed after the latest edits.
- This update did not run a build or tests.
- The earlier Home and Ant layouts were reviewed at desktop, tablet and mobile widths before the current service expansion; review the expanded pages at narrow widths before launch.
- The quote forms do not send or persist enquiries; connect them to the client's chosen email/API/CRM before production use.
- Service detail content is adapted from `A1_Website_Content_Revised.docx`. Confirm business-specific authorisations and service scope before publishing specialist service claims.
- Confirm whether the supplied phone, starting price ($180), service coverage, and appointment wording are approved client details.
- Review final mobile screenshots on a real device or browser emulator after future CSS edits. Several layout refinements were made from full-page iPhone screenshots.
- The project does not yet include deployment configuration, privacy policy content, or confirmed image attribution text.

## Exact next steps

1. Review `/`, `/services`, `/services/ant-control` and representative service detail routes at desktop, tablet and mobile widths.
2. Connect the preview quote forms to the business's chosen email/API/CRM endpoint and add confirmed success and error states.
3. Confirm business contact details, pricing, service availability and specialist authorisations before publishing.
4. Add other non-service pages from the content master only when requested, then confirm privacy details and image attribution before deployment.
