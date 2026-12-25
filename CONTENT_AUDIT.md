# A1 website content migration audit

## Update, 25 December 2026: details that looked AI-made

The words still follow the reference site. These small differences are on purpose:

- The capital labels above headings are gone ("MORE PEST SERVICES", "YOUR NEXT STEP"), and so are the labels above some panels and link groups.
- Arrows, ticks, middle dots and long dashes became plain punctuation. "Cockroach Control Process – What's Included" reads "What's included in our cockroach control process".
- Headings use sentence-style capitals and have no full stop at the end.
- The home page's "Clear advice. Practical protection." line and a few repeated quote buttons are gone. "Real solutions. Clear communication." reads "Real solutions and clear communication".
- No page says how many suburbs have their own page. The home page no longer lists them. Other pages show the suburb search first, then the list, with a note that the rest of metropolitan Melbourne is serviced too.
- "Can't find your suburb?" reads "Do we service your suburb?", because the search now stands on its own.
- Quote forms: "Address of site" replaces "Suburb or postcode"; Residential and Commercial replace Home and Business.

Postcodes and map positions come from GeoNames (CC BY 4.0, credited on the image credits page). The postcodes were checked against two other public lists.

## Update, 25 December 2026: licence, ABN and privacy policy

- The business supplied Victorian pest control licence L013151 and ABN 81 699 211 160. They replace "available on request" on the home, About, Residential and Commercial pages, and the footer shows them on every page.
- The privacy page is now a full policy at `/privacy-policy`. It also covers Facebook and Instagram lead forms, cookies and advertising tools. It has not had a legal review.
- Every page is written out as plain HTML when the site is built.

## Update, 22 December 2026: matched to the reference site

The Wix reference site could be opened this time, so its 76 pages were compared with ours page by page. Its wording now replaces the DOCX wording wherever the reference has the page. The sections below this one describe the earlier DOCX migration and are kept for history.

**Where the text lives now**

| Content | File |
|---|---|
| Services, commercial industries, advice, company and legal pages | `src/app/page-content/pages/<slug>.ts`, one file per page |
| Suburb pages | `src/app/locations/locations.data.ts`; the list of suburbs is in `area-list.ts` |
| List of 19 services in four groups | `src/app/page-content/service-categories.ts` |
| Home and the services directory | `src/app/home/home.component.*`, `src/app/services/services-index.component.*` |

**Added:** 8 commercial industry pages and 7 advice and pricing pages that we did not have.

**Only on our site, so left in their own words:** carpet moths, termite management systems, Caroline Springs, FAQs, and terms.

**Left out on purpose:** the reference's map, its extra photos and their captions and credits, the "Loading enquiry form" message, and links that point back to the page they are on. "The form at the top of this page" reads "the form on this page", because our form is at the bottom.

**Changed for launch.** The reference still shows placeholders. Ours does not:

| On the reference | On our site |
|---|---|
| Draft prices: annual plan $249, regular plan $420, commercial from $110 a visit, and six figures in the cost guide | "Personalised quote" |
| Proposed response target, arrival window, and 90-day and 30-day follow-up periods | Left out of the service commitment page |
| Licence number, ABN and insurer "to be added" | Insurer "available on request". The licence and ABN were added on 25 December |
| Privacy page says enquiries use Wix forms | Our own policy, rewritten on 25 December |

The internal notices on the terms and termite management systems pages were also removed.

**Still to confirm with the business**

- That licence L013151 covers timber pests, because the site offers termite treatment. The licence card and the public register show what it covers.
- The insurer.
- That $180 is the full price including GST.
- That the terms page has had its business and legal review. It was marked as a draft waiting for one.
- Training and product accreditation for termite management systems, and the qualifications, agreement and cover for pre-purchase inspections.
- A Wildlife Controller Licence, if A1 ever offers possum trapping itself. The page currently says A1 is not offering that.

**Opening pages directly.** The live site runs on Cloudflare, which only serves files that exist. Until this update, every page except the home page gave a blank 404 when opened directly or refreshed, and `/services` redirected to itself. The rules in `src/legacy-routes/_redirects` fix both. A mistyped address outside `/services`, `/content` and `/service-areas` still gets Cloudflare's blank 404.

## Sources reviewed

All Markdown files in the project root and the revised Word document were reviewed. The DOCX contains 30 page briefs, shared navigation and footer copy, form text, launch notes, and editorial references.

| Source | Purpose in this migration |
|---|---|
| `A1_Website_Content_Revised.docx` | Primary page-by-page content source: 30 pages, SEO titles/descriptions, public copy, FAQs, CTAs, form fields, shared footer/navigation text, and publication notes. |
| `writing-block.md` | Earlier approved homepage copy and page structure. It informed the existing visual homepage and remains a secondary content source where the newer DOCX says to preserve the approved homepage. |
| `deep-research-report.md` | Service architecture, suburb recommendations, SEO and technical guidance; recommendations are distinguished from approved claims and copy. |
| `brand-spec.md` | Existing palette, type and image direction. The current site theme was retained. |
| `SKILL.md`, `SKILL 1.md`, `SKILL 3.md` | Page structure, accessibility, interaction, responsive design and project-preservation guidance. |
| `PROJECT_CONTEXT.md`, `TASKS.md`, `README.md` | Application architecture, prior implementation and project notes. |

The reference Wix URL could not be accessed by the available browser/web tools in this session. The user supplied screenshots, but they do not expose the full set of pages or collapsed answers. As a result, this audit verifies against the DOCX and Markdown and does not claim a full Wix-to-app comparison. No absent Wix copy was invented.

## Source-to-component map

| Source content | New application location |
|---|---|
| Homepage structure, hero, service areas, FAQs, enquiry form | `src/app/home/home.component.html`, `.ts`, `.scss` |
| All 30 DOCX page briefs, extracted public-facing copy, SEO titles and descriptions | `src/app/source-content/source-pages.data.ts` and `source-content-page.component.*` |
| 23 pest, termite and property service pages | `/services/:slug` routes, rendered from DOCX records by `SourceContentPageComponent` |
| About, FAQs, contact, privacy and terms legacy paths | `/about`, `/faqs`, `/contact`, `/privacy`, `/terms` redirect to DOCX page content |
| Service-area brief and five suburb pages | `/service-areas` DOCX page; `/service-areas/{melton,caroline-springs,tarneit,truganina,werribee}` retain the research-priority pages |
| Header, navigation and shared footer links | `src/app/site-layout/site-layout.component.html` |

`source-pages.data.ts` keeps the source order and content blocks, FAQs, CTAs and metadata. Developer-only editorial notes and keyword/image instructions are not shown as customer copy. Pages that the DOCX says require validation display a concise publication check notice. Privacy and terms are marked as drafts.

## Required section comparison

“Not verifiable” in the Original Website column means the live Wix reference could not be retrieved. It does not mean that the Wix page lacks the content. The Ant page screenshot is partial evidence only.

| Section | In Original Website | In Markdown | In New Website | Status |
|---|---|---|---|---|
| Hero | Not verifiable beyond supplied screenshots | Yes | Yes; home title, intro and service CTA are present | Complete against DOCX; Wix parity unverified |
| Treatment methods | Not verifiable beyond supplied screenshots | Yes, primarily service structure/recommendations | Yes; pest-specific options are in the corresponding page copy | Complete against DOCX |
| Process | Not verifiable | Yes | Yes; four homepage steps are preserved | Complete against DOCX |
| Pricing | Not verifiable | Yes | Yes; selected general treatments from $180, quote factors and specialist exclusions are present | Complete against DOCX; confirm GST and unavoidable charges before publishing |
| Commercial services | Not verifiable | Yes | Yes; industries, site planning, schedules, records and FAQs are present | Complete against DOCX |
| Before and after | Not verifiable | Yes | Yes; service-specific preparation, aftercare and follow-up copy is present | Complete against DOCX |
| Ant species | Not verifiable | Partial | Source copy discusses species differences and examples; no unsupported species-card descriptions were added | Complete against DOCX; screenshot parity unverified |
| Signs of infestation | Not verifiable | Yes | Yes; pest-specific signs and termite warning signs are present | Complete against DOCX |
| DIY treatment limitations | Not verifiable | Partial | Yes; source cautions are preserved on relevant pest pages | Complete against DOCX |
| FAQs | Not verifiable; collapsed answers unavailable | Yes | Yes; homepage has 8; pest/service briefs have 3 each where supplied; central FAQ page has 12 | Complete against DOCX; Wix answers unverified |
| Service locations | Not verifiable | Yes | Yes; metropolitan regions and listed suburbs plus 5 research-priority suburb routes | Complete against supplied content; actual coverage needs owner confirmation |
| Other services | Not verifiable | Yes | Yes; all 23 DOCX pest, termite and property service pages are linked from the service directory | Complete against DOCX |
| Footer and final CTA | Not verifiable | Yes | Yes; phone, service links, legal links and quote entry points are present | Complete against DOCX; published lead handling still needs a live endpoint |

## Thirty-page coverage and item-level checks

For pages 2–30, the renderer includes each public copy block in source order, retains source subheadings, displays supplied question/answer pairs as accessible disclosure items, and links the source CTA to a working form or contact route. `FAQs` below is the count of individual Q&A pairs extracted, not the count of headings.

| # | DOCX page / route | Copy blocks | FAQs | CTA | New website status |
|---:|---|---:|---:|---:|---|
| 01 | Home `/` | 41 | 8 | 6 | Main visual homepage retained; DOCX hero, 6 differentiators, 4 process steps and all 8 FAQs migrated. Service links point to full source pages. |
| 02 | About `/about` | 8 | 0 | 1 | Complete |
| 03 | General Pest Control `/services/general-pest-control` | 8 | 3 | 1 | Complete |
| 04 | Residential `/services/residential-pest-control` | 13 | 3 | 1 | Complete |
| 05 | Commercial `/services/commercial-pest-control` | 9 | 3 | 1 | Complete |
| 06 | Ants `/services/ant-control` | 9 | 3 | 1 | Complete |
| 07 | Cockroaches `/services/cockroach-control` | 8 | 3 | 1 | Complete |
| 08 | Rodents `/services/rodent-control` | 6 | 3 | 1 | Complete |
| 09 | Spiders `/services/spider-control` | 6 | 3 | 1 | Complete |
| 10 | Bed Bugs `/services/bed-bug-control` | 6 | 3 | 1 | Complete |
| 11 | Fleas & Ticks `/services/flea-control` | 6 | 3 | 1 | Complete |
| 12 | Wasps `/services/wasp-control` | 6 | 3 | 1 | Complete |
| 13 | Bees `/services/bee-management` | 6 | 3 | 1 | Complete; publication check notice included |
| 14 | Silverfish `/services/silverfish-control` | 6 | 3 | 1 | Complete |
| 15 | Carpet Beetles `/services/carpet-beetle-control` | 4 | 3 | 1 | Complete |
| 16 | Carpet Moths `/services/carpet-moth-control` | 6 | 3 | 1 | Complete |
| 17 | Millipedes `/services/millipede-control` | 6 | 3 | 1 | Complete |
| 18 | Mealybugs `/services/mealybug-control` | 5 | 3 | 1 | Complete; permissions/scope check notice included |
| 19 | Possums `/services/possum-management` | 6 | 3 | 1 | Complete; blocked from publication pending wildlife licence verification |
| 20 | Termite Inspections `/services/termite-inspections` | 7 | 3 | 1 | Complete |
| 21 | Termite Treatments `/services/termite-treatment` | 8 | 3 | 1 | Complete |
| 22 | Termite Prevention `/services/termite-prevention` | 7 | 3 | 1 | Complete |
| 23 | Termite Systems `/services/termite-barriers` | 6 | 3 | 1 | Complete; training/system verification notice included |
| 24 | Pre-purchase `/services/pre-purchase-inspection` | 6 | 3 | 1 | Complete; reporting/qualification verification notice included |
| 25 | End-of-Lease `/services/end-of-lease-pest-control` | 5 | 3 | 1 | Complete |
| 26 | Service Areas `/service-areas` | 9 | 0 | 1 | Complete; five suburb-detail routes retained |
| 27 | FAQs `/faqs` | 1 | 12 | 1 | Complete |
| 28 | Contact `/contact` | 7 | 0 | 0 | Complete; shared quote form fields and preview-only behavior implemented |
| 29 | Privacy `/privacy` | 7 | 0 | 0 | Draft copy present with business/legal review notice |
| 30 | Terms `/terms` | 7 | 0 | 0 | Draft copy present with business/legal review notice |

The service-area detail pages for Melton, Caroline Springs, Tarneit, Truganina and Werribee are additional pages recommended in the research brief, not separate page briefs in the DOCX. Their content remains coverage-qualified and should be confirmed against the business’s actual service boundary.

## Shared content, links and form behavior

- Source page paths and prior project paths route to the corresponding content (`/about-us`, `/faqs`, `/contact-us`, `/privacy-policy`, `/terms-and-conditions`, and original pest/termite URLs included).
- The accessible shared quote form includes name, phone, optional email, suburb/postcode, service, property type and optional details. Service pages preselect their service.
- The current app is a prototype: the form validates and displays a local preview message but does not transmit or store leads. The privacy notice says this plainly; no success message falsely claims receipt.
- Phone CTAs use `tel:+61406161308`. Page CTAs link to the relevant quote form or contact page. Related service links are rendered on service pages.
- Footer includes service, FAQ, location, contact, privacy and terms navigation. The mobile helper remains part of the existing layout.
- Five individual suburb routes are preserved from the earlier research-led implementation; no branch addresses, local testimonials or suburb-specific operating claims were fabricated.

## Validation and remaining limits

- `npm run build` completed successfully after adding the source-content renderer and route aliases.
- The dev server returned HTTP 200 for home, service, location, legacy information and new DOCX routes, including `/content/faqs`, `/content/contact-us`, `/content/privacy-policy` and `/content/terms-and-conditions`.
- A live visual review could not be completed because the browser access host was unavailable. Responsive styles were added for the new content and forms, but desktop/mobile appearance should still be reviewed in a working browser.
- The Wix site’s complete live pages, collapsed FAQ answers, internal targets and forms remain unverified because the reference URL was inaccessible.
- Before production, confirm legal/business details, price display (including GST and unavoidable charges), licences and specialist authorisations, available services, service-area boundaries, warranties, report scope/standards, privacy/data practices, and connect the form to an approved submission service. Possum management must stay unpublished until the required wildlife controller licensing is verified.
