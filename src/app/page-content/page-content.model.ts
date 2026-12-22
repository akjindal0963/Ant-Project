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
  /** Short description shown under the label where links appear as cards. */
  text?: string;
}

/** A paragraph, a list (written as an array), or a detail the business still has to confirm. */
export type ContentPart = RichText | RichText[] | { draft: string };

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
  label?: string;
  title?: string;
  price?: string;
  body?: ContentPart[];
  actions?: ContentLink[];
}

export type ContentBlock =
  | { type: 'text'; text: RichText }
  | { type: 'subheading'; text: string }
  | { type: 'list'; items: RichText[] }
  | { type: 'cards'; cards: ContentCard[]; columns?: 3; numbered?: boolean }
  | ContentPanel
  /** Quote and phone buttons. */
  | { type: 'actions'; links: ContentLink[] }
  /** Compact links to other sections or pages. */
  | { type: 'links'; label?: string; links: ContentLink[] }
  /** A titled set of links, each with its own description. */
  | { type: 'group'; label: string; title: string; text: string; links: ContentLink[] }
  | { type: 'table'; columns: string[]; rows: { label: RichText; note?: string; value: string; draft?: boolean }[] }
  /** A remark the business has to settle before launch. */
  | { type: 'notice'; title: string; text: RichText[] }
  | { type: 'faqs'; items: { question: string; answer: RichText[] }[] }
  /** Blocks shared by many pages. */
  | { type: 'areas' }
  | { type: 'suburb-checker' }
  | { type: 'other-services' };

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
  /** Label of the phone button. Defaults to "Call 0406 161 308". */
  call?: string;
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
  /** Hook for the page-specific hero styles in styles.css. */
  pageNumber?: number;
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
