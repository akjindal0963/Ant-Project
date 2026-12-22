import { PageContent } from '../page-content.model';

export const page: PageContent = {
  label: 'Pest control guides', parent: null, title: 'Pest Control Advice & Guides Melbourne',
  seoTitle: 'Pest Control Advice & Guides Melbourne | A1 Termite & Pest Control',
  metaDescription: 'Practical Melbourne pest control guides covering prices, treatment frequency, preparation and early termite warning signs, with links to pest-specific advice.',
  hero: {
    lead: 'Find clear and practical information to help you identify pest concerns, prepare for a treatment and make informed decisions.',
    text: 'Start with one of our guides below, or explore the relevant service for your pest.',
    action: { label: 'Ask about your pest problem', href: '#quote' }
  },
  sections: [
    {
      title: 'Pest control advice and guides',
      blocks: [
        { type: 'text', text: 'Four practical guides to answer the most common questions before booking pest control.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'Pest control cost guide',
              body: ['Understand starting prices, service inclusions, factors affecting your quote and specialist treatment options.'],
              links: [{ label: 'Read the cost guide', href: '/content/pest-control-cost-guide' }]
            },
            {
              title: 'How often should you get pest control?',
              body: ['Compare indicative residential and commercial review schedules, seasonal patterns and when to get advice sooner.'],
              links: [{ label: 'Read the frequency guide', href: '/content/how-often-pest-control' }]
            },
            {
              title: 'Preparing for pest control',
              body: ['Use a practical preparation and aftercare checklist, with treatment-specific precautions.'],
              links: [{ label: 'Read the preparation guide', href: '/content/prepare-for-pest-control' }]
            },
            {
              title: 'Early signs of termites',
              body: ['Recognise possible warning signs, what not to disturb and when to arrange a termite inspection.'],
              links: [{ label: 'Read the termite guide', href: '/content/early-signs-termites' }]
            }
          ]
        }
      ]
    },
    {
      title: 'Identify common pest concerns',
      blocks: [
        { type: 'text', text: 'Use our pest-specific service information for signs, treatment methods and prevention.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'Ants and cockroaches', body: ['Common species, trails, feeding and harbourage patterns.'],
              links: [{ label: 'Ants', href: '/services/ant-control' }, { label: 'Cockroaches', href: '/services/cockroach-control' }]
            },
            {
              title: 'Rodents and spiders', body: ['Signs of activity, access and appropriate pest management.'],
              links: [{ label: 'Rodents', href: '/services/rodent-control' }, { label: 'Spiders', href: '/services/spider-control' }]
            },
            {
              title: 'Termites and fabric pests', body: ['Recognise when specialist assessment is important.'],
              links: [
                { label: 'Termites', href: '/services/termite-inspections' },
                { label: 'Carpet beetles', href: '/services/carpet-beetle-control' },
                { label: 'Bed bugs', href: '/services/bed-bug-control' }
              ]
            }
          ],
          columns: 3
        }
      ]
    },
    {
      title: 'Find information for your property',
      blocks: [
        { type: 'text', text: 'Choose the service that suits the property and pest concern.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'Residential pest management', body: ['Households, rental properties, apartments and specialist enquiries.'],
              links: [{ label: 'Residential services', href: '/services/residential-pest-control' }]
            },
            {
              title: 'Commercial pest management',
              body: ['Monitoring, treatment and reporting based on your premises and operations.'],
              links: [{ label: 'Commercial services', href: '/services/commercial-pest-control' }]
            },
            {
              title: 'Ongoing protection', body: ['Compare one-off treatment, annual reviews and ongoing protection options.'],
              links: [{ label: 'Protection plans', href: '/content/pest-protection-plans' }]
            }
          ],
          columns: 3
        }
      ]
    },
    {
      title: 'Related guides and services',
      blocks: [
        { type: 'text', text: 'Find relevant services, practical booking information and answers to common questions.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'Explore pest control services', body: ['Find the right service for your home or business.'],
              links: [
                { label: 'All pest control services', href: '/services' },
                { label: 'Residential pest control', href: '/services/residential-pest-control' }
              ]
            },
            {
              title: 'Pricing and quotations', body: ['Understand costs and what affects the treatment quote.'],
              links: [{ label: 'A1 pricing', href: '/pricing' }, { label: 'Pest control cost guide', href: '/content/pest-control-cost-guide' }]
            },
            {
              title: 'What to expect from A1', body: ['Read our service commitments and common customer questions.'],
              links: [
                { label: 'Our service commitment', href: '/content/service-commitment' },
                { label: 'Frequently asked questions', href: '/content/faqs' }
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
    title: 'Need advice about a specific pest?',
    text: ['Tell us what you have seen and which areas are affected. We can help you identify the right next step and provide a personalised quote.'],
    formTitle: 'Request a free quote', formText: 'Tell us about your property and pest concerns.',
    formPrivacy: 'Read our [privacy information](/content/privacy-policy).'
  }
};
