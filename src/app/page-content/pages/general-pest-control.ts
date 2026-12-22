import { PageContent } from '../page-content.model';

export const page: PageContent = {
  pageNumber: 3, label: 'General Pest Control', title: 'General Pest Control Melbourne',
  seoTitle: 'General Pest Control Melbourne | A1 Termite & Pest Control',
  metaDescription: 'Targeted general pest control for Melbourne homes and businesses, with selected treatments from $180.',
  hero: {
    lead: 'Targeted general pest control for Melbourne homes and businesses, with selected treatments from $180.',
    text: 'Get a personalised quote and clear treatment advice before booking.'
  },
  sections: [
    {
      title: 'Why choose A1 for general pest control?',
      blocks: [
        { type: 'text', text: 'General pest control for Melbourne homes and businesses.' },
        {
          type: 'cards',
          cards: [
            { title: 'Licensed Local Technicians', body: ['Professional local pest control, with treatment matched to the pest and property.'] },
            { title: 'Upfront Pricing', body: ['Covered pests, treatment inclusions and price agreed before work.'] },
            { title: 'Prevention and Aftercare', body: ['Treatment-specific preparation, precautions and advice to reduce recurrence.'] }
          ],
          columns: 3
        }
      ]
    },
    {
      title: 'What general pest control can include',
      blocks: [
        { type: 'text', text: 'General pest treatments target the agreed common pests and areas; they do not automatically cover every species.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'Ants and crawling insects',
              body: ['Assessment of trails, nesting activity and entry points around kitchens, bathrooms and exterior areas.'],
              links: [{ label: 'Ant control', href: '/services/ant-control' }]
            },
            {
              title: 'Cockroaches',
              body: ['Treatment depends on species and breeding activity. German cockroach infestations may need a dedicated programme.'],
              links: [{ label: 'Cockroach control', href: '/services/cockroach-control' }]
            },
            {
              title: 'Spiders and silverfish',
              body: ['Assess sheltered areas, entry points and moisture conditions before selecting treatment.'],
              links: [{ label: 'Spider control', href: '/services/spider-control' }, { label: 'Silverfish control', href: '/services/silverfish-control' }]
            }
          ],
          columns: 3
        }
      ]
    },
    {
      title: 'Signs it may be time for pest control',
      blocks: [
        { type: 'text', text: 'An isolated sighting does not always mean there is an infestation. Look for patterns and changes in activity.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'Recurring indoor sightings',
              body: ['Ant trails, live cockroaches or insects appearing repeatedly in kitchens, bathrooms and cupboards.']
            },
            {
              title: 'Activity around entry points',
              body: ['Recurring webs, insects around doors and windows, or activity near outdoor walls and garages.']
            },
            {
              title: 'Evidence of a specialist problem',
              body: ['Droppings, gnaw marks, suspected bed bugs or termite damage require a different assessment from a general treatment.']
            }
          ],
          columns: 3
        }
      ]
    },
    {
      title: 'Our general pest treatment methods',
      blocks: [
        { type: 'text', text: 'We select methods according to the identified pest, the property and applicable product directions.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'Targeted treatments',
              body: ['Apply suitable registered products to agreed, permitted areas such as accessible harbourages and entry routes.']
            },
            {
              title: 'Baiting and monitoring',
              body: ['Where appropriate, use pest-specific baiting or monitoring to target activity and assess the need for follow-up.']
            },
            {
              title: 'Practical prevention',
              body: ['Discuss suitable entry-point repairs, cleaning, moisture reduction and changes that can reduce pest shelter.']
            }
          ],
          columns: 3
        }
      ]
    },
    {
      title: 'When a specialist treatment is needed',
      blocks: [
        { type: 'text', text: 'Not every pest problem is suitable for a standard general pest service. We confirm the scope before booking.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'Rats and mice',
              body: ['Rodent activity requires a separate assessment of evidence, entry routes and appropriate controls.'],
              links: [{ label: 'Rat and mouse control', href: '/services/rodent-control' }]
            },
            {
              title: 'Bed bugs',
              body: ['Bed bug treatment requires specific identification, room preparation and follow-up planning.'],
              links: [{ label: 'Bed bug control', href: '/services/bed-bug-control' }]
            },
            {
              title: 'Termites',
              body: ['Suspected termite activity requires an appropriate timber pest assessment. Avoid disturbing suspected activity.'],
              links: [{ label: 'Termite inspection', href: '/services/termite-inspections' }]
            }
          ],
          columns: 3
        }
      ]
    },
    {
      title: 'Residential and commercial pest control',
      blocks: [
        { type: 'text', text: 'General pest management is tailored to the type of property and the affected areas.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'Homes, townhouses and apartments',
              body: ['Assess accessible living areas, kitchens, bathrooms, garages and external entry points.'],
              links: [{ label: 'Residential pest control', href: '/services/residential-pest-control' }]
            },
            {
              title: 'Rental and shared properties',
              body: ['Coordinate authorised access, tenant requirements and which pests and areas are included.'],
              links: [{ label: 'Property managers and strata', href: '/services/commercial-property-manager-pest-control' }]
            },
            {
              title: 'Commercial premises',
              body: ['Plan service access around operating hours, food areas, stock, sensitive areas and reporting requirements.'],
              links: [{ label: 'Commercial pest control', href: '/services/commercial-pest-control' }]
            }
          ],
          columns: 3
        }
      ]
    },
    {
      title: 'Our general pest control process',
      blocks: [
        { type: 'text', text: 'A clear sequence from your initial enquiry to aftercare.' },
        {
          type: 'cards',
          cards: [
            {
              title: '1. Inspect and identify',
              body: ['Review pest sightings, accessible hiding places, entry points and relevant property conditions.']
            },
            {
              title: '2. Confirm your quote',
              body: ['Agree the covered pests, treatment areas, preparation requirements and any follow-up terms before work begins.']
            },
            {
              title: '3. Carry out targeted treatment',
              body: ['Use suitable registered products or other appropriate methods according to site conditions and label directions.']
            },
            { title: '4. Review and prevent', body: ['Explain expected activity after treatment, precautions and practical prevention steps.'] }
          ]
        },
        { type: 'actions', links: [{ label: 'Get a free quote', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }] }
      ]
    },
    {
      title: 'Before and after your treatment',
      blocks: [
        { type: 'text', text: 'Preparation and re-entry requirements depend on the treatment selected.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'Before your appointment',
              body: ['Provide access to agreed areas. Tell us about children, pets, aquariums, food and sensitive occupants.'],
              links: [{ label: 'Preparation guide', href: '/content/prepare-for-pest-control' }]
            },
            {
              title: 'During and after treatment',
              body: ['Follow product-specific instructions on access, ventilation, re-entry and cleaning. Monitor activity and contact us if concerns continue.']
            }
          ]
        }
      ]
    },
    {
      title: 'Reduce recurring pest problems',
      blocks: [
        { type: 'text', text: 'Simple property maintenance can help make your home or business less attractive to pests.' },
        {
          type: 'cards',
          cards: [
            { title: 'Food and waste', body: ['Store food securely, clean crumbs and spills, and manage rubbish regularly.'] },
            { title: 'Moisture and shelter', body: ['Address leaks, standing water and unnecessary clutter around sheltered areas.'] },
            { title: 'Entry points', body: ['Check door seals, screens and suitable gaps around service penetrations.'] }
          ],
          columns: 3
        }
      ]
    },
    {
      title: 'General Pest Control Pricing Melbourne',
      blocks: [
        { type: 'text', text: 'Transparent starting price for selected standard general pest treatments.' },
        {
          type: 'panel', title: 'Selected general pest treatments', price: 'From $180',
          body: [
            'The quote confirms the covered pests, property size, agreed areas and proposed treatment before work begins.',
            '**What affects your quote?**',
            [
              'Property size, access and affected areas',
              'Pest type and level of activity',
              'Specialist treatment or follow-up needs',
              'Commercial access and monitoring requirements'
            ],
            'Specialist pest treatments and commercial services are individually quoted.'
          ],
          actions: [{ label: 'Get a free quote', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }]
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
              question: 'What does a general pest treatment cover?',
              answer: ['The quote specifies the pests and areas covered. It does not automatically include every pest species or specialist treatment.']
            },
            {
              question: 'How much does general pest control cost?',
              answer: ['Selected general pest treatments start from $180. The final quote depends on the property, pests and service scope.']
            },
            {
              question: 'Do I need to leave my home?',
              answer: ['That depends on the proposed treatment, products and occupants. Follow the specific access and re-entry instructions given before the visit.']
            },
            {
              question: 'How often should I arrange pest control?',
              answer: ['Frequency depends on pest pressure, property conditions and previous activity. We can recommend an appropriate interval after assessment.']
            },
            {
              question: 'Do you treat businesses?',
              answer: ['Yes. Commercial pest management is individually quoted, taking account of operating hours, monitoring and reporting needs.']
            },
            {
              question: 'Do you cover my suburb?',
              answer: [
                'We welcome enquiries across metropolitan Melbourne. Check your suburb below or contact us to confirm service availability.',
                '[Search your suburb](#suburb-checker)'
              ]
            },
            {
              question: 'Are all pests included in the $180 starting price?',
              answer: ['No. It applies to selected general pest treatments. Specialist pests and additional work are quoted separately.']
            },
            {
              question: 'Can pest control be arranged around children and pets?',
              answer: ['Tell us about children, pets and sensitive occupants before booking. Preparation, precautions and re-entry requirements depend on the treatment selected.']
            },
            {
              question: 'What if I still see pests afterwards?',
              answer: ['Expected activity varies by species and treatment. Record what you see and contact us to discuss whether follow-up is appropriate.']
            },
            {
              question: 'Can I request treatment for more than one pest?',
              answer: ['Yes. Describe each concern before booking so we can confirm which treatments can be combined and which need a separate assessment.']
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
                { label: 'Restaurants and cafes', href: '/services/commercial-restaurant-pest-control' },
                { label: 'Offices and retail', href: '/services/commercial-office-retail-pest-control' },
                { label: 'Property managers and strata', href: '/services/commercial-property-manager-pest-control' },
                { label: 'Childcare centres', href: '/services/commercial-childcare-pest-control' },
                { label: 'Hotels and accommodation', href: '/services/commercial-hotel-pest-control' },
                { label: 'Warehouses and logistics', href: '/services/commercial-warehouse-pest-control' },
                { label: 'Schools and education', href: '/services/commercial-school-pest-control' },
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
    formPrivacy: 'Read our [privacy information](/content/privacy-policy).', service: 'General Pest Control'
  },
  related: [
    { label: 'Ant control', href: '/services/ant-control' },
    { label: 'Cockroach control', href: '/services/cockroach-control' },
    { label: 'Rodent control', href: '/services/rodent-control' },
    { label: 'Residential services', href: '/services/residential-pest-control' }
  ]
};
