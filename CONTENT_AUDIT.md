# A1 website content migration audit

## Source inventory and limits

All nine Markdown files in the project root were read. No Markdown files were found in subdirectories.

| Source file | Purpose and use in this migration |
|---|---|
| `writing-block.md` | Canonical revised homepage copy, section order, six service cards, four reasons to choose A1, four step process, quote guidance, termite feature, residential and commercial content, Melbourne service area copy, six FAQs, final CTA, form fields, footer links and homepage SEO. |
| `deep-research-report.md` | Site architecture and SEO recommendations, service page content structure, selected suburbs, technical/accessibility guidance, and restrictions against unsupported claims. It explicitly says it did not use the Wix prototype as a source. Recommendations are not represented as existing Wix copy. |
| `brand-spec.md` | Charcoal, electric blue, white and cool gray palette; Marcellus/Jost type pairing; natural color photography; content and claim rules. |
| `SKILL.md` | Landing page structure, accessibility, metadata, branded 404, content and interaction review guidance. |
| `SKILL 1.md` | Existing project design preservation, brand and asset rules, no fabricated proof, responsive and content handling guidance. |
| `SKILL 3.md` | Gesture and motion guidance for the existing draggable quote helper. It does not contain website copy. |
| `PROJECT_CONTEXT.md` | Existing Angular application architecture, routes, implemented pages and known limitations. |
| `TASKS.md` | Existing implementation checklist, completed work and open launch requirements. |
| `README.md` | Project identifier only. |

The referenced live URL (`https://headless-lqlkqphmajl-bansalaakash13-140e.wix-site-host.com/ants.html`) could not be opened by the available web tool. The repository contains a full-page screenshot of the Ant Control page and a top-page crop. The screenshot makes section copy and the ten FAQ questions visible, but only the first FAQ answer is expanded. The earlier `A1_Website_Content_Revised.docx` mentioned in project history is not present in this workspace. Consequently, the audit does not claim that hidden FAQ answers or pages absent from the screenshots match Wix. They are flagged below.

## Content-to-component map

| Source area | Application destination |
|---|---|
| Revised homepage, service cards, reasons to choose A1, process, pricing, termite feature, property types, service areas, FAQs, final CTA and SEO | `src/app/home/home.component.html`, `home.component.ts`, `home.component.scss`, and homepage metadata in `home.component.ts` |
| Ant Control screenshot: hero, source explanation, risks, methods, process, price, commercial work, preparation/aftercare, species, signs, DIY limitations, FAQs, suburbs, other services and final CTA | `src/app/ant-page/ant-page.component.html`, `.ts`, `.scss` |
| Research service architecture and individual service topics | `src/app/services/services-index.component.*`, `src/app/service-page/service-pages.data.ts`, and `service-page.component.*` |
| Research priority suburbs | `src/app/locations/locations.data.ts`, `locations-index.component.*`, and `location-page.component.*` |
| Research recommendations for About, Pricing, Contact and legal pages | `src/app/info-pages/info-pages.data.ts` and `info-page.component.*` |
| Shared navigation and footer links | `src/app/site-layout/site-layout.component.html` and `.ts` |

## Required section comparison

`Not captured` means that the available Wix screenshot does not show that page/section. It does not mean Wix lacks it. Status `Partial` is used where copy, destinations, business facts or reference evidence remain incomplete.

| Section | In Original Website | In Markdown | In New Website | Status |
|---|---|---|---|---|
| Hero | Yes, Ant Control screenshot | Yes, homepage brief and research page pattern | Yes, Home and Ant Control | Partial |
| Treatment methods | Yes, Ant Control screenshot | Yes, service page structure recommends treatment options | Yes, five method cards | Complete for visible Ant screenshot |
| Process | Yes, Ant Control screenshot | Yes, four homepage steps and service page structure | Yes, four Home steps and eight Ant inclusions | Complete for visible copy |
| Pricing | Yes, Ant Control screenshot | Yes, quote factors and no invented prices | Yes, Ant factors and selected general-service $180 qualifier | Partial: confirm business pricing before publishing |
| Commercial services | Yes, Ant Control screenshot | Yes, homepage commercial content and commercial service architecture | Yes, Home, service detail and Ant commercial content | Complete for provided copy; operational claims need confirmation |
| Before and after | Yes, Ant Control screenshot | Yes, preparation/aftercare themes | Yes, preparation, post-treatment and prevention lists | Complete for visible copy |
| Ant species | Yes, Ant Control screenshot | No species list in homepage brief | Yes, six species cards and descriptions | Complete for visible copy |
| Signs of infestation | Yes, Ant Control screenshot | Yes, termite signs; no ant signs list | Yes, seven Ant activity signs and termite feature | Complete for visible Ant list |
| DIY treatment limitations | Yes, Ant Control screenshot | No dedicated homepage section | Yes, DIY limitations and ant/termite identification | Complete for visible copy |
| FAQs | Yes, Ant Control screenshot | Yes, six general homepage FAQs | Yes, six Home FAQs; ten Ant questions and one visible answer | Partial: nine Wix Ant answers are hidden/unverifiable |
| Service locations | Yes, Ant Control screenshot | Yes, Melbourne regions and five priority suburb pages | Yes, five priority suburb pages and five Ant region groups | Partial: only the five research-priority suburbs have individual pages; remaining screenshot chips are coverage labels |
| Other services | Yes, Ant Control screenshot | Yes, six primary services and additional flea/general/commercial services | Yes, six Home cards, 23 service topics and 16 Ant cards | Partial: service availability and specialist scope need business confirmation |
| Footer and final CTA | Yes, Ant Control screenshot | Yes, CTA fields, privacy note, contact and footer links | Yes, shared footer and Ant/Home CTA forms | Partial: forms are preview-only |

## Paragraph, list, card and FAQ verification

### Homepage (`writing-block.md`)

| Content item | Source detail | New website state |
|---|---|---|
| Hero | H1 “Pest Control Melbourne for Homes & Businesses”; tailored solutions statement; pest examples; Melbourne coverage, clear advice, upfront quotes, flexible appointments; quote/call actions; send a photo note; four trust highlights | Present, with source text incorporated. Phone number is the existing project/reference number. |
| Service cards | Ant, Cockroach, Spider, Rodent, Termite, Bed Bug; descriptions and descriptive CTA per card | Six cards present. The additional-services sentence now links to flea treatments, general pest control and ongoing commercial pest management. |
| Why choose A1 | Identify problem; match treatment to pest; clear quote/scope; prevention and aftercare | All four headings and paragraphs added to Home. |
| Process | Tell us; assess/recommend; treat; aftercare/prevention | All four original steps added to Home. |
| Pricing | Factors: pest, size, infestation, access, treatment; explain cost before chargeable work | Present. No homepage price claim is added from this block. |
| Termite feature | Possible mud tubes, timber damage/surface changes and discarded wings; avoid disturbance; arrange assessment | Present. |
| Residential | Homeowners, renters and property managers; examples of kitchen ants, appliance cockroaches and roof rodents | Present in the residential coverage content. |
| Commercial | Commercial premises; recommendations depend on pest/property/operation; one-off and ongoing work | Present in commercial content and service detail. |
| Service area | Melbourne west, north, east, southeast; confirm coverage by suburb | Present with coverage qualification and suburb navigation. Five unique suburb pages are present as the research priority set. |
| Home FAQs | All six original questions are present; answers cover price, children/pets, leaving during service, duration, same-day availability and photos | Six questions and answers are present. The current copy is semantically aligned, though not every sentence is verbatim to the source. Same-day remains conditional. |
| Final CTA and fields | Contact/inspection invitation; required pest, suburb, name, mobile; optional details and photo; privacy statement | Pest, suburb, name, mobile, details and photo controls are present. Submission is explicitly preview-only and does not transmit or store. |
| Footer | Quick links, seven named services, contact, Privacy Policy, Terms & Conditions | Shared footer has the main page links, contact number, privacy, terms and all seven named service links. |
| SEO | Title, description, primary H1 and keyword themes | Unique Home title and meta description are set. The source keyword list is not rendered as content, appropriately. |

### Ant Control screenshot

| Visible source item | New website state |
|---|---|
| Hero heading, explanatory copy, selected-treatment $180 note, phone/quote CTA and residential/commercial highlights | Present. Screenshot’s quote form appears at the top beside the hero; new page retains a full form at the final CTA and a hero quote link. |
| “Get rid of ants at the source” three explanatory cards | Three cards present. |
| “Why ant control should not wait” six cards: Food contamination; Expanding colonies; Hidden infestations; Electrical & appliance problems; Bites & stings; Business hygiene concerns | All six headings and visible descriptions present. |
| Five professional treatment method cards | All five headings and descriptions present. |
| Eight service inclusion cards | All eight headings and visible descriptions present. |
| Ant price card and five pricing factors | Present, with screenshot’s selected-general-treatment caveat. |
| Commercial introduction and five business cards | Present, including food businesses, offices/retail/warehouses, schools/childcare, ongoing management and flexible appointments. |
| Preparation, aftercare/follow-up and prevention lists | All visible bullet items and accompanying paragraph present. |
| Six ant species cards | All six visible names and descriptions present. |
| Seven signs | Seven visible signs present. |
| DIY limitations and ant-vs-termite comparison | Both visible paragraphs present. |
| Ten Ant FAQ questions | All ten visible questions present. Only the first answer is visible in the screenshot and is migrated; other answers remain unavailable. |
| Five Melbourne region groups and suburb names | Five groups and the visible suburb chips are present. Only the five research-priority suburbs have dedicated pages; the rest are non-clickable coverage labels. |
| Other service cards | Sixteen screenshot cards (15 services and all-services card) are present with descriptions and displayed starting-price notes. Those prices and specialist availability must be confirmed before publication. |
| Final CTA, call, quote form and privacy link | Present; form remains preview-only. |

## Other pages and research recommendations

- The service directory and reusable detail page contain 23 pest, termite and property-service topics. Several are recommended architecture from `deep-research-report.md`, not verified original Wix page copy. The missing DOCX/live pages prevent a source-faithful paragraph comparison for those routes.
- The five individual location pages cover Melton, Caroline Springs, Tarneit, Truganina and Werribee, the report’s initial priority suburbs. Their copy correctly asks A1 to confirm address availability and does not fabricate local jobs, reviews or suburb-specific property facts.
- About, Pricing, Contact, Privacy and Terms pages exist. The first three are informational drafts based on project-wide positioning; Privacy and Terms explicitly describe the preview and require review against actual business/data operations. They are not treated as approved legal documents.
- A custom not-found page, shared header, phone links and internal route links exist. The quote forms currently do not submit or persist leads; production lead handling remains unimplemented.
- The research report recommends additional routes such as a termite hub and commercial subsections for restaurants/cafes, offices and warehouses. The current site covers these topics in the service page set and Ant commercial section, but does not provide a separate route for each suggested subcategory.

## Remaining items needed for a fully verified migration

1. Make the live reference available to the browser, or provide its exported page copy/HTML, so all pages and collapsed FAQ answers can be checked.
2. Add the missing `A1_Website_Content_Revised.docx` or the remaining original page-content source files to this project.
3. Confirm the $180 starting/minimum price wording, exact service menu, appointment availability and specialist authorisations.
4. Confirm actual serviceable suburbs and decide whether the screenshot’s non-priority suburb chips should be routable pages or informational coverage labels.
5. Connect the quote forms to an approved endpoint and review the privacy notice against its actual data flow.
6. Complete browser-based desktop and mobile review after the content changes; a production build is run for this update, but no live-browser review is available in this session.
