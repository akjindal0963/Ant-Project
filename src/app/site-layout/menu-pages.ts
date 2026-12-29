export type DirectoryLink = {
  label: string;
  path: string;
  /** Other words people may search for. */
  keywords?: string;
  postcode?: string;
  /** What the suburb search on the service areas page should look up, for places without a page of their own. */
  suburb?: string;
};

export const commercialPages: DirectoryLink[] = [
  { label: 'Restaurants & cafes', path: '/services/commercial-restaurant-pest-control', keywords: 'kitchen hospitality takeaway' },
  { label: 'Warehouses & logistics', path: '/services/commercial-warehouse-pest-control', keywords: 'storage distribution loading dock' },
  { label: 'Childcare centres', path: '/services/commercial-childcare-pest-control', keywords: 'daycare kindergarten early learning' },
  { label: 'Schools & education', path: '/services/commercial-school-pest-control', keywords: 'university campus college' },
  { label: 'Offices & retail', path: '/services/commercial-office-retail-pest-control', keywords: 'shops stores workplace' },
  { label: 'Property managers & strata', path: '/services/commercial-property-manager-pest-control', keywords: 'body corporate real estate landlord' },
  { label: 'Hotels & accommodation', path: '/services/commercial-hotel-pest-control', keywords: 'motel hostel serviced apartments' },
  { label: 'Food manufacturing', path: '/services/commercial-food-manufacturing-pest-control', keywords: 'factory processing production' }
];

export const resourcePages: DirectoryLink[] = [
  { label: 'Pricing & quotes', path: '/pricing', keywords: 'cost prices' },
  { label: 'Preparing for pest control', path: '/content/prepare-for-pest-control', keywords: 'before treatment aftercare' },
  { label: 'Early signs of termites', path: '/content/early-signs-termites', keywords: 'flying ants mud tubes' },
  { label: 'FAQs', path: '/content/faqs', keywords: 'questions answers help guarantee warranty how often' }
];
