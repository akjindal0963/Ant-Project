import { PageContent } from '../page-content.model';

export const page: PageContent = {
  label: 'Pricing & quotes', parent: null, title: 'Pest control prices Melbourne',
  seoTitle: 'Pest Control Prices Melbourne | A1 Termite & Pest Control',
  metaDescription: 'A1 pest control services start from $180, except termite and commercial work, which are by free quote. See what affects the final price.',
  hero: {
    lead: 'A1 pest control services start from $180, except termite and commercial work, which are by free quote. See what affects the final price.',
    text: 'Get a personalised quote and clear treatment advice before booking.'
  },
  sections: [
    {
      title: 'What your price includes',
      blocks: [
        { type: 'text', text: 'Confirm the total payable price and agreed scope before booking.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'General treatments',
              body: ['General pest treatments start from $180.'],
              links: [{ label: 'General pest control', href: '/services/general-pest-control' }]
            },
            {
              title: 'Specialist services',
              body: ['Bed bugs and other specialist work start from $180. Get a free quote for termite work.'],
              links: [{ label: 'Specialist services', href: '/services' }]
            },
            {
              title: 'Commercial programmes', body: ['Get a free quote for one-off visits and ongoing monitoring.'],
              links: [{ label: 'Commercial pest control', href: '/services/commercial-pest-control' }]
            }
          ],
          columns: 3
        }
      ]
    },
    {
      title: 'Pest control pricing and packages',
      blocks: [
        { type: 'text', text: 'All services start from $180, except termite and commercial work, which are by free quote. Note: Final prices will depend on the type of treatment, level of infestation, and size of the property.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'General pest treatment from $180',
              body: ['For common household pests. Property size, pest type and treatment needs affect the final price.'],
              links: [{ label: 'General pest control', href: '/services/general-pest-control' }]
            },
            {
              title: 'Specialist treatment from $180',
              body: ['Rodent, bed bug and other specialist services. Get a free quote for termite work.'],
              links: [{ label: 'Explore services', href: '/services' }]
            },
            {
              title: 'Regular protection from $180',
              body: ['Discuss preventative and ongoing servicing options based on the property and pest pressure.'],
              links: [{ label: 'Protection plans', href: '/content/pest-protection-plans' }]
            },
            {
              title: 'Commercial pest management: get a free quote',
              body: ['The quote considers site size, operating hours, monitoring, documentation and service frequency.'],
              links: [{ label: 'Commercial pest control', href: '/services/commercial-pest-control' }]
            }
          ]
        }
      ]
    },
    {
      title: 'What affects your final quote?',
      blocks: [
        { type: 'text', text: 'A clear quote avoids unexpected scope changes.' },
        {
          type: 'cards',
          cards: [
            { title: 'Property and access', body: ['Size, layout, accessible areas and site conditions influence the time and method required.'] },
            { title: 'Pest and activity', body: ['Species, severity, infestation spread and previous treatment affect the proposed approach.'] },
            {
              title: 'Inclusions and follow-ups',
              body: ['Ask which pests, areas and visits are included. Confirm applicable taxes and written terms before accepting your quote.']
            }
          ],
          columns: 3
        }
      ]
    },
    {
      title: 'What your quotation should explain',
      blocks: [
        { type: 'text', text: 'Compare treatment scope and service inclusions, not only the starting price.' },
        {
          type: 'cards',
          cards: [
            { title: 'Covered pests and areas', body: ['The proposed service identifies the pests and accessible areas included.'] },
            { title: 'Preparation and access', body: ['Know the preparation, occupancy and treatment-specific requirements before the appointment.'] },
            { title: 'Additional visits', body: ['Confirm whether monitoring or follow-up is included and how extra work is authorised.'] },
            {
              title: 'Commercial service arrangements',
              body: ['Site-specific proposals consider monitoring, documentation, scheduling and individual business requirements.']
            }
          ]
        }
      ]
    },
    { blocks: [{ type: 'suburb-checker' }] }
  ],
  quote: {
    title: 'Request your personalised pest control quote',
    text: ['Tell us about the pest, property and suburb. We confirm the treatment scope, availability and price before booking.'],
    formTitle: 'Request a free quote', formText: 'Tell us about your property and pest concerns.',
    formPrivacy: 'Read our [privacy policy](/privacy-policy).'
  }
};
