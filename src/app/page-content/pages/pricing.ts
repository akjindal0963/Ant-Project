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
      title: 'Pest control prices at a glance',
      blocks: [
        {
          type: 'text',
          text: 'Final prices will depend on the type of treatment, level of infestation, and size of the property.'
        },
        {
          type: 'table', columns: ['Service', 'Price or quotation'],
          rows: [
            {
              label: '[General pest control](/services/general-pest-control)',
              note: 'Property size, areas and covered pests are confirmed in your quote.',
              value: 'From $180'
            },
            {
              label: '[Specialist German cockroach control](/services/cockroach-control)',
              note: 'Pricing depends on infestation, property and required visits.', value: 'From $180'
            },
            {
              label: '[Rodent control](/services/rodent-control)',
              note: 'Assessment and agreed controls; monitoring visits may be separate.', value: 'From $180'
            },
            {
              label: '[Bed bug treatment](/services/bed-bug-control)',
              note: 'Room scope and repeat-visit programme assessed separately.', value: 'From $180'
            },
            {
              label: '[Flea and tick control](/services/flea-control)', note: 'Indoor/outdoor scope and preparation affect the quote.',
              value: 'From $180'
            },
            {
              label: '[Possum management](/services/possum-management)',
              note: 'Access, entry points and follow-up work affect the quote.', value: 'From $350'
            },
            {
              label: '[Termite inspection](/services/termite-inspections)',
              note: 'Building accessibility and inspection scope affect pricing.', value: 'Get a free quote'
            },
            {
              label: '[Termite treatment and prevention](/services/termite-treatment)',
              note: 'Site-specific inspection and management proposal required.', value: 'Get a free quote'
            },
            {
              label: '[Commercial pest management](/services/commercial-pest-control)',
              note: 'Site size, reporting, access and service frequency.', value: 'Get a free quote'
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
      title: 'Before you accept a quote',
      blocks: [
        { type: 'text', text: 'Compare what each quote includes, not only the starting price.' },
        {
          type: 'panel', title: 'Ask what your quote includes',
          body: [
            [
              'Which pests and accessible areas are covered?',
              'Is the total payable consumer price clear, including any applicable GST and unavoidable charges?',
              'How many visits are included, and are extra visits quoted separately?',
              'What preparation, occupancy and access requirements apply?',
              'What follow-up terms and exclusions are stated in writing?',
              'Will any change to the agreed scope be authorised before work proceeds?'
            ]
          ]
        }
      ]
    },
    {
      title: 'Common price questions',
      blocks: [
        {
          type: 'faqs',
          items: [
            {
              question: 'Is one visit enough?',
              answer: ['Sometimes one treatment is enough. Some pests need monitoring or more visits. We tell you about any extra charge before you book.']
            },
            {
              question: 'Can you give a price over the phone?',
              answer: ['Often, yes. Difficult infestations and timber pest work may need an inspection first.']
            },
            {
              question: 'How can I get the most accurate quote?',
              answer: ['Tell us your suburb, property type and size, what you have seen and where, and any earlier treatment. Photos help if you can take them safely.']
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
