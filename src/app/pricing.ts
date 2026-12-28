/** Starting prices, shown across the website. Possum work is the one service that starts higher. */
export const startingPrice = '$180';
export const possumStartingPrice = '$350';
export const priceNote = 'Note: Final prices will depend on the type of treatment, level of infestation, and size of the property.';

/** Services that show no starting price, only the invitation to get a quote. */
export const quoteOnlyServices = ['termite-inspections', 'termite-treatment', 'termite-prevention'];

/** Termite and commercial work is quoted, so those pages name no starting price. */
export const isQuoteOnlyService = (slug: string) => quoteOnlyServices.includes(slug) || slug.startsWith('commercial-');

export const startingPriceFor = (slug: string) => slug === 'possum-management' ? possumStartingPrice : startingPrice;
