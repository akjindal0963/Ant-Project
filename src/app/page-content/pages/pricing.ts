import { PageContent } from '../page-content.model';

export const page: PageContent = {
  label: 'Pricing & quotes', parent: null, title: 'Pest Control Prices Melbourne',
  seoTitle: 'Pest Control Prices Melbourne | A1 Termite & Pest Control',
  metaDescription: 'Understand A1 pest control starting prices, specialist quotations and factors that affect the cost of treatment.',
  hero: {
    lead: 'Understand A1 pest control starting prices, specialist quotations and factors that affect the cost of treatment.',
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
              body: ['The existing advertised starting price applies only to selected general treatments; confirm the final price for your property.'],
              links: [{ label: 'General pest control', href: '/services/general-pest-control' }]
            },
            {
              title: 'Specialist services',
              body: ['Termites, bed bugs, wildlife and other specialist work require a personalised quote based on assessment.'],
              links: [{ label: 'Specialist services', href: '/services' }]
            },
            {
              title: 'Commercial programmes', body: ['One-off visits and ongoing monitoring are quoted for the site and scope.'],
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
        { type: 'text', text: 'Selected general pest treatments from $180. All other scopes and prices are confirmed before booking.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'General pest treatment — from $180',
              body: ['A starting price for selected general pest treatments. Property size, pest type and treatment needs may affect the quote.'],
              links: [{ label: 'General pest control', href: '/services/general-pest-control' }]
            },
            {
              title: 'Specialist treatment — personalised quote',
              body: ['Rodent, bed bug, termite and other specialist services are assessed individually.'],
              links: [{ label: 'Explore services', href: '/services' }]
            },
            {
              title: 'Regular protection — custom quote',
              body: ['Discuss preventative and ongoing servicing options based on the property and pest pressure.'],
              links: [{ label: 'Protection plans', href: '/content/pest-protection-plans' }]
            },
            {
              title: 'Commercial pest management — custom quote',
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
    formPrivacy: 'Read our [privacy information](/content/privacy-policy).'
  }
};
