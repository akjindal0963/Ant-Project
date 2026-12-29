/**
 * Services that are written and ready but not offered yet. They are left out of every list, menu,
 * form and page link, and their address leads to the services page.
 *
 * To bring one back, remove it from this list and build again.
 * tools/page-list.mjs reads this list too, so keep it as plain quoted names.
 */
export const hiddenServices: string[] = ['pre-purchase-inspection', 'termite-barriers'];

export const isHidden = (slug: string): boolean => hiddenServices.includes(slug);

export const offersPrePurchase = !isHidden('pre-purchase-inspection');
export const offersTermiteBarriers = !isHidden('termite-barriers');

/**
 * Advice pages folded into another page or put away for now. Each old address opens the page named here,
 * and links to it are left out. Protection plans is only hidden: remove its line to bring it back.
 * tools/page-list.mjs reads this list too, so keep it as plain quoted names.
 */
export const movedPages: Record<string, string> = {
  'pest-control-cost-guide': 'pricing',
  'how-often-pest-control': 'faqs',
  'service-commitment': 'faqs',
  'pest-control-guides': 'faqs',
  'pest-protection-plans': 'residential-pest-control'
};

/** Customer reviews are put away for now: set to true and build again to show them. */
export const showReviews: boolean = false;
