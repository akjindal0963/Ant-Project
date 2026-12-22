export type DirectoryLink = {
  label: string;
  path: string;
  /** Other words people may search for. */
  keywords?: string;
  /** Line icon on a 24 x 24 grid, as an SVG path. */
  icon?: string;
};

export const commercialPages: DirectoryLink[] = [
  { label: 'Restaurants & cafes', path: '/services/commercial-restaurant-pest-control', keywords: 'kitchen hospitality takeaway',
    icon: 'M6 3v6a3 3 0 0 0 6 0V3M9 3v18M18 21V3c-2.5 1.5-3.5 4.5-3.5 8v3H18' },
  { label: 'Warehouses & logistics', path: '/services/commercial-warehouse-pest-control', keywords: 'storage distribution loading dock',
    icon: 'M3 21V9l9-5 9 5v12M7 21v-9h10v9M7 16.5h10' },
  { label: 'Childcare centres', path: '/services/commercial-childcare-pest-control', keywords: 'daycare kindergarten early learning',
    icon: 'M3 13h8v8H3zM13 13h8v8h-8zM8 4h8v9H8z' },
  { label: 'Schools & education', path: '/services/commercial-school-pest-control', keywords: 'university campus college',
    icon: 'M2 9.5 12 5l10 4.5L12 14zM6 11.5V16c3.5 3 8.5 3 12 0v-4.5M22 9.5V15' },
  { label: 'Offices & retail', path: '/services/commercial-office-retail-pest-control', keywords: 'shops stores workplace',
    icon: 'M4 11v10h16V11M5 4h14l2 5a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0zM10 21v-5h4v5' },
  { label: 'Property managers & strata', path: '/services/commercial-property-manager-pest-control', keywords: 'body corporate real estate landlord',
    icon: 'M2 21h20M4 21V10h8M12 21V3h8v18M7.5 14h.01M7.5 17.5h.01M16 7h.01M16 11h.01M16 15h.01' },
  { label: 'Hotels & accommodation', path: '/services/commercial-hotel-pest-control', keywords: 'motel hostel serviced apartments',
    icon: 'M3 5v15M3 16h18v4M21 16v-3a3 3 0 0 0-3-3h-7v6M7 13.5a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6z' },
  { label: 'Food manufacturing', path: '/services/commercial-food-manufacturing-pest-control', keywords: 'factory processing production',
    icon: 'M3 21V11l5 3.5V11l5 3.5V11l3 2V4h3l2 17zM7.5 17.5h.01M12 17.5h.01M16.5 17.5h.01' }
];

/** The hub for these pages, Pest advice & guides, is the title link of the menu. */
export const resourcePages: DirectoryLink[] = [
  { label: 'Protection plans', path: '/content/pest-protection-plans', keywords: 'annual regular ongoing',
    icon: 'M12 3 4 6v6q0 6 8 10 8-4 8-10V6ZM9 12l2 2 4-4' },
  { label: 'Service commitment', path: '/content/service-commitment', keywords: 'guarantee warranty follow-up',
    icon: 'M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM8.5 14 7 21.5l5-2.8 5 2.8L15.5 14' },
  { label: 'Pest control cost guide', path: '/content/pest-control-cost-guide', keywords: 'price prices',
    icon: 'M3 3h8.5L21 12.5 12.5 21 3 11.5ZM7.5 7.5h.01' },
  { label: 'How often to treat', path: '/content/how-often-pest-control', keywords: 'frequency schedule',
    icon: 'M4 5h16v16H4zM4 10h16M8 3v4M16 3v4M9 15l2 2 4-4' },
  { label: 'Preparing for pest control', path: '/content/prepare-for-pest-control', keywords: 'before treatment aftercare',
    icon: 'M9 5H5v16h14V5h-4M9 3h6v4H9zM9 12h6M9 16h4' },
  { label: 'Early signs of termites', path: '/content/early-signs-termites', keywords: 'flying ants mud tubes',
    icon: 'M10 17a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM15 15l6 6M10 6.5V10.5M10 13.5h.01' },
  { label: 'Pricing & quotes', path: '/pricing', keywords: 'cost prices',
    icon: 'M6 2.5h12v19l-3-2-3 2-3-2-3 2zM9.5 8h5M9.5 12h5' },
  { label: 'FAQs', path: '/content/faqs', keywords: 'questions answers help',
    icon: 'M21 11a9 9 0 0 1-12.6 8.3L3 21l1.6-5a9 9 0 1 1 16.4-5ZM9.5 9a2.5 2.5 0 1 1 4 2c-1 .6-1.5 1-1.5 2M12 16h.01' }
];
