/**
 * The written content of a page, kept apart from its layout.
 * Each page has one file in ./pages; ContentSectionsComponent decides how a block looks.
 */

/** Text that may hold [label](link) and **bold** runs. */
export type RichText = string;

export interface ContentLink {
  label: string;
  /** A site path, a #section on the same page, a tel: number or an outside address. */
  href: string;
  /** Short description shown under the label in a titled set of links. */
  text?: string;
}

/** A paragraph, or a list (written as an array). */
export type ContentPart = RichText | RichText[];

export interface ContentCard {
  title: string;
  body?: ContentPart[];
  /** Further explanation behind a "What this involves" toggle. */
  more?: { label: string; text: RichText[] };
  links?: ContentLink[];
}

export interface ContentPanel {
  type: 'panel';
  id?: string;
  tone?: 'dark';
  title?: string;
  price?: string;
  body?: ContentPart[];
  actions?: ContentLink[];
}

export type ContentBlock =
  | { type: 'text'; text: RichText }
  | { type: 'subheading'; text: string }
  | { type: 'list'; items: RichText[] }
  /** Short texts side by side, or steps that follow one another from top to bottom. */
  | { type: 'cards'; cards: ContentCard[]; columns?: 3; steps?: boolean }
  | ContentPanel
  /** Quote and phone buttons. */
  | { type: 'actions'; links: ContentLink[] }
  /** Compact links to other sections or pages. */
  | { type: 'links'; label?: string; links: ContentLink[] }
  /** A titled set of links, each with its own description. */
  | { type: 'group'; title: string; text: string; links: ContentLink[] }
  | { type: 'table'; columns: string[]; rows: { label: RichText; note?: string; value: string }[] }
  | { type: 'faqs'; items: { question: string; answer: RichText[] }[] }
  /** Blocks shared by many pages. */
  | { type: 'areas' }
  | { type: 'certifications' }
  | { type: 'suburb-checker' }
  | { type: 'other-services' }
  /** Services as the home page shows them, a grid of cards with the pest drawn above each name. Every service unless a page words its own. */
  | { type: 'service-cards'; links?: ContentLink[] };

export interface ContentSection {
  id?: string;
  title?: string;
  blocks: ContentBlock[];
}

export interface PageHero {
  lead?: RichText;
  text?: RichText;
  price?: { label: string; value: string; note: string };
  points?: string[];
  note?: RichText;
  /** First button. Defaults to "Get a free quote". */
  action?: ContentLink;
}

/** The closing invitation and the quote form beside it. */
export interface QuoteContent {
  title: string;
  text: RichText[];
  small?: string[];
  asideTitle?: string;
  aside?: RichText[];
  formTitle: string;
  formText?: string;
  formCall?: RichText;
  formPrivacy: RichText;
  /** Service selected in the form when the page opens. */
  service?: string;
}

export interface PageContent {
  /** Name in the breadcrumb. */
  label: string;
  /** Page above this one in the breadcrumb: Services unless set, null for pages directly under Home. */
  parent?: ContentLink | null;
  title: string;
  seoTitle: string;
  metaDescription: string;
  hero: PageHero;
  sections: ContentSection[];
  quote?: QuoteContent;
  /** Links in the row above the footer. */
  related?: ContentLink[];
}
