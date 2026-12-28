/** Starting prices, shown across the website. Possum work is the one service that starts higher. */
export const startingPrice = '$180';
export const possumStartingPrice = '$350';
export const priceNote = 'Note: Final prices will depend on the type of treatment, level of infestation, and size of the property.';

export const startingPriceFor = (slug: string) => slug === 'possum-management' ? possumStartingPrice : startingPrice;
