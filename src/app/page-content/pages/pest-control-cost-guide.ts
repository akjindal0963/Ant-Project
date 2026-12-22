import { PageContent } from '../page-content.model';

export const page: PageContent = {
  label: 'Pest control cost guide', parent: { label: 'Pest control guides', href: '/content/pest-control-guides' },
  title: 'How Much Does Pest Control Cost in Melbourne?',
  seoTitle: 'How Much Does Pest Control Cost in Melbourne? | A1 Termite & Pest Control',
  metaDescription: 'Understand Melbourne pest control costs, selected general pest treatments from $180, specialist quotations, follow-ups and factors affecting your final price.',
  hero: {
    lead: 'Selected general pest treatments start from $180. Understand what affects pricing and why specialist pest problems require a personalised quote.',
    text: 'Compare the scope, covered pests and visits before accepting a quote.',
    action: { label: 'Get a personalised quote', href: '#quote' }
  },
  sections: [
    {
      title: 'Pest control prices at a glance',
      blocks: [
        {
          type: 'text',
          text: 'The advertised starting price applies only to selected general pest treatments. Other figures below are proposed planning examples for the final website review, not market averages or confirmed A1 prices.'
        },
        {
          type: 'table', columns: ['Service', 'Price or quotation'],
          rows: [
            {
              label: '[General pest control](/services/general-pest-control)',
              note: 'Selected standard treatments; size, areas and covered pests to be confirmed.',
              value: 'From $180 (existing advertised starting price)'
            },
            {
              label: '[Specialist German cockroach control](/services/cockroach-control)',
              note: 'Pricing depends on infestation, property and required visits.', value: 'Proposed from $250 — draft', draft: true
            },
            {
              label: '[Rodent control](/services/rodent-control)',
              note: 'Assessment and agreed controls; monitoring visits may be separate.', value: 'Proposed from $220 — draft',
              draft: true
            },
            {
              label: '[Bed bug treatment](/services/bed-bug-control)',
              note: 'Room scope and repeat-visit programme assessed separately.', value: 'Proposed from $350 per room — draft',
              draft: true
            },
            {
              label: '[Flea and tick control](/services/flea-control)', note: 'Indoor/outdoor scope and preparation affect the quote.',
              value: 'Proposed from $200 — draft', draft: true
            },
            {
              label: '[Termite inspection](/services/termite-inspections)',
              note: 'Building accessibility and inspection scope affect pricing.', value: 'Proposed from $250 — draft', draft: true
            },
            {
              label: '[Termite treatment and prevention](/services/termite-treatment)',
              note: 'Site-specific inspection and management proposal required.', value: 'Personalised quote after assessment'
            },
            {
              label: '[Commercial pest management](/services/commercial-pest-control)',
              note: 'Site size, reporting, access and service frequency.', value: 'Proposed from $110 per visit — draft', draft: true
            }
          ]
        },
        {
          type: 'notice', title: 'Draft — confirm before launch',
          text: [
            'All proposed figures to be confirmed before launch, including GST-inclusive consumer prices, property-size limits, included pests, treatment areas, travel, extra rooms, follow-ups and any minimum charge. Confirm whether the currently advertised $180 is the total consumer price. No example is a binding price.',
            'Illustrative planning details only; not an advertised offer, guarantee or binding service term. Final written quotes and service terms will apply.'
          ]
        }
      ]
    },
    {
      title: 'What determines your pest control quote?',
      blocks: [
        { type: 'text', text: 'A quote reflects the actual pest, property and service requirements rather than a fixed price for every home.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'Property size and layout',
              body: ['A unit, townhouse, single-storey and double-storey home may require different time, access and treatment areas.']
            },
            {
              title: 'Pest species and activity',
              body: ['A routine general treatment differs from German cockroaches, rodents, bed bugs and active termites.']
            },
            {
              title: 'Access and affected areas',
              body: ['Roof voids, garages, outbuildings and locked or inaccessible areas can change the agreed scope.']
            },
            {
              title: 'Infestation and prior treatments',
              body: ['Widespread or persistent activity may require identification, monitoring or more than one visit.']
            },
            {
              title: 'Follow-up and exclusions',
              body: ['Confirm which follow-up visits, materials and areas are included and what requires a separate quote.']
            },
            {
              title: 'Commercial requirements',
              body: ['Operating hours, monitoring locations, documentation, food safety arrangements and review frequency affect a business quote.']
            }
          ],
          columns: 3
        }
      ]
    },
    {
      title: 'What to compare when choosing a pest controller',
      blocks: [
        { type: 'text', text: 'A lower starting price only helps when you are comparing equivalent service scopes.' },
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
      title: 'Frequently asked questions',
      blocks: [
        { type: 'text', text: 'Practical answers about starting prices, treatment scope, quotations and what is included.' },
        {
          type: 'faqs',
          items: [
            {
              question: 'Does the $180 starting price cover every pest?',
              answer: ['No. It applies to selected general treatments only. Specialist pests, severe infestations, additional areas or recurring programmes may be quoted separately.']
            },
            {
              question: 'Is one visit enough?',
              answer: ['Sometimes a single treatment is appropriate for a defined problem. Some pests require monitoring or multiple visits. Confirm the proposed service and any additional charges before booking.']
            },
            {
              question: 'Can you provide a fixed price over the phone?',
              answer: ['We may be able to provide an appropriate quote from the information supplied. Complex infestations or timber pest work may require inspection and a separate proposal.']
            },
            {
              question: 'How can I get the most accurate quote?',
              answer: ['Provide your suburb, property type and size, pest evidence, affected areas, previous treatments and access needs. Share photographs when safe to do so.']
            }
          ]
        },
        {
          type: 'panel', title: 'Have a question?',
          body: ['Tell us about your property and pest concerns to request a personalised quote.'],
          actions: [{ label: 'Get a free quote', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }]
        }
      ]
    },
    {
      title: 'Related guides and services',
      blocks: [
        { type: 'text', text: 'Compare pricing, ongoing protection and service arrangements before you book.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'Pricing and quotes', body: ['Explore published pricing and what you can expect from our service.'],
              links: [{ label: 'A1 pricing and packages', href: '/pricing' }, { label: 'Service commitment', href: '/content/service-commitment' }]
            },
            {
              title: 'Ongoing pest protection', body: ['Discuss suitable service schedules and protection options.'],
              links: [
                { label: 'Protection plans', href: '/content/pest-protection-plans' },
                { label: 'Treatment frequency guide', href: '/content/how-often-pest-control' }
              ]
            },
            {
              title: 'Preparing to book', body: ['Identify the right service and understand appointment preparation.'],
              links: [
                { label: 'Explore pest control services', href: '/services' },
                { label: 'Preparing for pest control', href: '/content/prepare-for-pest-control' }
              ]
            }
          ],
          columns: 3
        }
      ]
    },
    { blocks: [{ type: 'suburb-checker' }] }
  ],
  quote: {
    title: 'Get an accurate pest control quote',
    text: ['Share your property type, suburb, pest concerns and affected areas. We will explain the proposed inclusions and total payable amount before you book.'],
    formTitle: 'Request a free quote', formText: 'Tell us about your property and pest concerns.',
    formPrivacy: 'Read our [privacy information](/content/privacy-policy).'
  }
};
