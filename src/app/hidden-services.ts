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
