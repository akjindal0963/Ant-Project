import { PageContent } from '../page-content.model';

export const page: PageContent = {
  pageNumber: 2, label: 'About Us', title: 'About A1 Termite & Pest Control',
  seoTitle: 'About Us | A1 Termite & Pest Control Melbourne',
  metaDescription: 'Learn about A1\'s approach to professional pest control for Melbourne homes, rental properties and businesses.',
  hero: {
    lead: 'Learn about A1\'s approach to professional pest control for Melbourne homes, rental properties and businesses.',
    text: 'Get a personalised quote and clear treatment advice before booking.'
  },
  sections: [
    {
      title: 'Practical pest control, clear communication',
      blocks: [
        { type: 'text', text: 'A1 Termite & Pest Control focuses on targeted assessment, appropriate treatment and useful preventative advice.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'Residential pest control',
              body: ['Solutions for common household pests, rental properties and specialist pest enquiries.'],
              links: [{ label: 'Residential services', href: '/services/residential-pest-control' }]
            },
            {
              title: 'Commercial pest management',
              body: ['Tailored preventative management, monitoring and service documentation suited to business premises.'],
              links: [{ label: 'Commercial services', href: '/services/commercial-pest-control' }]
            },
            { title: 'Our service approach', body: ['We confirm the pest problem, treatment scope, access needs and price before proceeding.'] }
          ],
          columns: 3
        }
      ]
    },
    {
      title: 'Professional credentials and service commitments',
      blocks: [
        { type: 'text', text: 'Business and professional credentials are available on request, including for commercial onboarding.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'Pest control licence',
              body: ['Applicable licence and authorisation requirements are confirmed before accepting regulated work.']
            },
            { title: 'ABN', body: ['Business registration details will be confirmed before launch.'] },
            { title: 'Insurance', body: ['Insurance information available on request, including for commercial onboarding.'] }
          ],
          columns: 3
        }
      ]
    },
    {
      title: 'What you can expect from A1',
      blocks: [
        { type: 'text', text: 'A consistent service approach for Melbourne homes and businesses.' },
        {
          type: 'cards',
          cards: [
            { title: 'Clear communication', body: ['We explain the proposed treatment, access, preparation and price before work begins.'] },
            {
              title: 'Property-specific pest management',
              body: ['We assess the actual pest concern and recommend a suitable approach rather than assuming every property needs the same treatment.']
            },
            {
              title: 'Flexible appointments',
              body: ['Discuss residential or commercial service timing, including after-hours options where available.']
            },
            { title: 'Practical prevention', body: ['We provide relevant advice about reducing access, food, moisture and shelter for pests.'] },
            {
              title: 'Commercial service documentation',
              body: ['Agree site-specific reporting, monitoring and contractor requirements before booking.']
            },
            { title: 'Ongoing support', body: ['We explain applicable follow-up terms and help assess continuing pest activity.'] }
          ],
          columns: 3
        }
      ]
    },
    {
      title: 'Our Melbourne service network',
      blocks: [
        { type: 'text', text: 'Explore the services and locations relevant to your property.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'Residential', body: ['Pest control for houses, apartments, rentals and shared accommodation.'],
              links: [{ label: 'Explore residential', href: '/services/residential-pest-control' }]
            },
            {
              title: 'Commercial', body: ['Pest management for restaurants, warehouses, childcare, schools and other industries.'],
              links: [{ label: 'Explore commercial', href: '/services/commercial-pest-control' }]
            },
            {
              title: 'Melbourne locations', body: ['Explore our complete suburb directory or search your location below.'],
              links: [{ label: 'Explore melbourne locations', href: '/content/service-areas' }]
            }
          ],
          columns: 3
        }
      ]
    },
    { blocks: [{ type: 'suburb-checker' }] }
  ],
  quote: {
    title: 'Request your personalised pest control quote',
    text: ['Tell us about the pest, property and suburb. We confirm the treatment scope, availability and price before booking.'],
    formTitle: 'Request a free quote', formText: 'Tell us about your property and pest concerns.',
    formPrivacy: 'Read our [privacy information](/content/privacy-policy).'
  },
  related: [
    { label: 'General pest control', href: '/services/general-pest-control' },
    { label: 'Commercial pest control', href: '/services/commercial-pest-control' },
    { label: 'Termite inspections', href: '/services/termite-inspections' }
  ]
};
