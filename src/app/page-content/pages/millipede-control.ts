import { PageContent } from '../page-content.model';

export const page: PageContent = {
  pageNumber: 17, label: 'Millipede Control', title: 'Millipede Control Melbourne',
  seoTitle: 'Millipede Control Melbourne | A1 Termite & Pest Control',
  metaDescription: 'Professional millipede assessment, prevention and targeted pest control for Melbourne homes and businesses.',
  hero: {
    lead: 'Millipede identification, prevention and targeted pest control enquiries for Melbourne properties.',
    text: 'Get a personalised quote based on pest activity, affected areas and property conditions.'
  },
  sections: [
    {
      title: 'Why millipedes enter properties',
      blocks: [
        { type: 'text', text: 'Millipedes commonly live in moist organic matter outdoors and may enter buildings when conditions change.' },
        {
          type: 'cards',
          cards: [
            { title: 'Signs of activity', body: ['Look for slow-moving, many-legged arthropods around doors, garages, patios and damp areas.'] },
            { title: 'Reduce outdoor shelter', body: ['Remove excessive leaf litter near entrances, improve drainage and manage damp garden edges.'] },
            { title: 'Reduce entry', body: ['Check door seals, screens and gaps around foundations and service penetrations.'] }
          ],
          columns: 3
        }
      ]
    },
    {
      title: 'Why choose A1 for millipede control?',
      blocks: [
        { type: 'text', text: 'Ask about assessment and treatment options for repeated indoor entry or activity around the property.' },
        {
          type: 'cards',
          cards: [
            { title: 'Source-Focused Inspection', body: ['Identify likely entry points, moisture and outdoor shelter.'] },
            { title: 'Targeted Treatment & Upfront Pricing', body: ['Agree suitable methods and price, based on species and property conditions.'] },
            {
              title: 'Prevention & Follow-up Advice',
              body: ['Address entry points and environmental conditions; results depend on surrounding pest pressure.']
            }
          ],
          columns: 3
        }
      ]
    },
    {
      title: 'Where millipede activity occurs',
      blocks: [
        { type: 'text', text: 'Repeated indoor entry can affect both homes and commercial properties.' },
        {
          type: 'cards',
          cards: [
            { title: 'Homes and garages', body: ['Check doors, windows, patios, damp edges and accessible entry points.'] },
            { title: 'Commercial premises', body: ['Assess loading entrances, storage areas and external perimeter conditions.'] },
            { title: 'Gardens and shared areas', body: ['Review damp organic matter, drainage, vegetation and building access routes.'] }
          ],
          columns: 3
        }
      ]
    },
    {
      title: 'Our millipede control process',
      blocks: [
        { type: 'text', text: 'Address the source of recurring entry as well as the immediate nuisance.' },
        {
          type: 'cards',
          cards: [
            { title: 'Identify the pest', body: ['Review sightings and distinguish millipedes from other crawling pests.'] },
            { title: 'Inspect access and shelter', body: ['Check accessible entry points, moisture, leaf litter and external conditions.'] },
            { title: 'Agree targeted management', body: ['Confirm suitable treatment scope, product restrictions and price for the property.'] },
            { title: 'Review prevention', body: ['Recommend practical exclusion and moisture-management steps and discuss follow-up if required.'] }
          ],
          numbered: true
        }
      ]
    },
    {
      title: 'Practical prevention and aftercare',
      blocks: [
        { type: 'text', text: 'Environmental conditions can influence recurring millipede activity.' },
        {
          type: 'cards',
          cards: [
            { title: 'Manage damp shelter', body: ['Reduce excessive leaf litter and accumulated organic material close to building entrances.'] },
            { title: 'Improve exclusion', body: ['Repair damaged door seals and screens and address accessible gaps where practical.'] },
            {
              title: 'Monitor after treatment',
              body: ['Follow treatment-specific instructions and report continued activity, especially after changes in weather.']
            }
          ],
          columns: 3
        }
      ]
    },
    {
      title: 'Millipede control quotations',
      blocks: [
        { type: 'text', text: 'Pricing is based on the affected areas, extent of activity, external access and proposed treatment.' },
        {
          type: 'cards',
          cards: [
            { title: 'Property assessment', body: ['Tell us where millipedes appear and how often they enter.'] },
            { title: 'Targeted treatment', body: ['We confirm the treatment scope and whether any additional visits are recommended.'] },
            { title: 'Commercial enquiries', body: ['Discuss premises layout, service timing and recurring monitoring requirements.'] }
          ],
          columns: 3
        }
      ]
    },
    {
      title: 'Frequently asked questions',
      blocks: [
        { type: 'text', text: 'Useful information before arranging a service.' },
        {
          type: 'faqs',
          items: [
            {
              question: 'Why are millipedes entering my property?',
              answer: ['They commonly live in moist organic matter outdoors. Changes in moisture and weather can contribute to movement into buildings through gaps.']
            },
            {
              question: 'Are millipedes insects?',
              answer: ['No. They are many-legged arthropods, not insects. Correct identification helps guide management.']
            },
            {
              question: 'Can you stop them returning permanently?',
              answer: ['Exclusion and reducing damp shelter can help lower recurring activity, but surrounding conditions and pest pressure can change.']
            },
            {
              question: 'Do you treat warehouses and businesses?',
              answer: ['Yes, we can assess the affected premises and agree a suitable treatment scope and service timing.']
            },
            {
              question: 'How much does millipede control cost?',
              answer: ['We provide a quote based on affected areas, accessibility and the treatment required.']
            },
            {
              question: 'Do you cover my suburb?',
              answer: [
                'We welcome enquiries across metropolitan Melbourne. Check your suburb below or contact us to confirm service availability.',
                '[Search your suburb](#suburb-checker)'
              ]
            }
          ]
        },
        {
          type: 'panel', title: 'Have a question?', body: ['Speak with our team or request your personalised quote.'],
          actions: [{ label: 'Get a free quote', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }]
        }
      ]
    },
    {
      title: 'Pest control service areas across Melbourne',
      blocks: [
        { type: 'text', text: 'Explore our 32 local service pages, grouped by Melbourne region.' },
        { type: 'areas' },
        {
          type: 'links',
          links: [{ label: 'View all service areas', href: '/content/service-areas' }, { label: 'Search your suburb', href: '#suburb-checker' }]
        }
      ]
    },
    {
      title: 'Other pest control services',
      blocks: [
        { type: 'text', text: 'Explore other treatment guides. Specialist availability and relevant authorisations are confirmed before booking.' },
        { type: 'other-services' },
        { type: 'links', links: [{ label: 'Protection plans', href: '/content/pest-protection-plans' }] }
      ]
    },
    { blocks: [{ type: 'suburb-checker' }] },
    {
      title: 'Related pest management and advice',
      blocks: [
        { type: 'text', text: 'Explore relevant services for homes and businesses.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'Commercial premises', body: ['Service planning and access can differ by industry.'],
              links: [
                { label: 'Childcare centres', href: '/services/commercial-childcare-pest-control' },
                { label: 'Schools and education', href: '/services/commercial-school-pest-control' },
                { label: 'Property managers and strata', href: '/services/commercial-property-manager-pest-control' },
                { label: 'Restaurants and cafes', href: '/services/commercial-restaurant-pest-control' },
                { label: 'Offices and retail', href: '/services/commercial-office-retail-pest-control' },
                { label: 'Hotels and accommodation', href: '/services/commercial-hotel-pest-control' },
                { label: 'Warehouses and logistics', href: '/services/commercial-warehouse-pest-control' },
                { label: 'Food manufacturing', href: '/services/commercial-food-manufacturing-pest-control' }
              ]
            },
            {
              title: 'Prepare for your visit', body: ['Understand preparation, aftercare and treatment scope before booking.'],
              links: [
                { label: 'Preparation guide', href: '/content/prepare-for-pest-control' },
                { label: 'Pricing and quotations', href: '/pricing' },
                { label: 'Pest advice and guides', href: '/content/pest-control-guides' },
                { label: 'Pest control cost guide', href: '/content/pest-control-cost-guide' }
              ]
            },
            {
              title: 'Ongoing protection', body: ['Discuss preventative monitoring where appropriate.'],
              links: [
                { label: 'Protection plans', href: '/content/pest-protection-plans' },
                { label: 'Residential services', href: '/services/residential-pest-control' },
                { label: 'Commercial pest management', href: '/services/commercial-pest-control' },
                { label: 'Service commitment', href: '/content/service-commitment' },
                { label: 'How often to arrange pest control', href: '/content/how-often-pest-control' }
              ]
            }
          ],
          columns: 3
        }
      ]
    }
  ],
  quote: {
    title: 'Request your personalised pest control quote',
    text: ['Tell us about the pest, property and suburb. We confirm the treatment scope, availability and price before booking.'],
    formTitle: 'Request a free quote', formText: 'Tell us about your property and pest concerns.',
    formPrivacy: 'Read our [privacy information](/content/privacy-policy).', service: 'Millipede Control'
  },
  related: [{ label: 'General pest control', href: '/services/general-pest-control' }, { label: 'Service areas', href: '/service-areas' }]
};
