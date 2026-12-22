import { PageContent } from '../page-content.model';

export const page: PageContent = {
  pageNumber: 21, label: 'Termite Treatments', title: 'Termite Treatment in Melbourne',
  seoTitle: 'Termite Treatment Melbourne | A1 Termite & Pest Control',
  metaDescription: 'Professional termite treatment enquiries in Melbourne. Active infestation assessment, management options and monitoring based on the building.',
  hero: {
    lead: 'Found active termites? Arrange an assessment',
    text: 'If you suspect termites in timber, a wall or a floor, avoid disturbing the area or applying household spray. We assess accessible evidence and discuss a treatment plan based on the infestation and building.',
    price: { label: 'Specialist service', value: 'Personalised quote', note: 'Pricing depends on the assessment, property and agreed treatment scope.' },
    points: ['Melbourne property enquiries', 'Clear personalised quotes'],
    note: 'Specialist timber-pest work and reporting depend on the technician’s relevant Victorian authorisations and the agreed service scope.',
    call: 'Call now · 0406 161 308'
  },
  sections: [
    {
      title: 'Why choose A1 for termite treatment?',
      blocks: [
        {
          type: 'cards',
          cards: [
            { title: 'Licensed Local Technicians', body: ['Professional pest control across Melbourne.'] },
            { title: 'Targeted Termite Management', body: ['Assess activity before recommending appropriate options.'] },
            { title: 'Upfront Pricing', body: ['Scope and price agreed before work.'] },
            { title: 'Monitoring & Follow-up', body: ['Discuss further inspections and treatment-specific terms.'] }
          ]
        }
      ]
    },
    {
      blocks: [
        {
          type: 'links', label: 'On this page',
          links: [
            { label: 'Treatment methods', href: '#methods' },
            { label: 'Our process', href: '#process' },
            { label: 'Pricing', href: '#pricing' },
            { label: 'Commercial', href: '#commercial' },
            { label: 'Before & after', href: '#preparation' },
            { label: 'Pest identification', href: '#species' },
            { label: 'FAQs', href: '#faqs' }
          ]
        }
      ]
    },
    {
      title: 'Address active termites at the source',
      blocks: [
        { type: 'text', text: '**Protect the evidence before choosing treatment.**' },
        {
          type: 'text',
          text: 'Termites may cause damage inside timber without obvious external signs. Breaking open galleries or spraying insects you can see can complicate a professional investigation.'
        },
        {
          type: 'text',
          text: 'A good proposal should distinguish treatment of active termites from measures designed to reduce future concealed entry. Baiting, monitoring and registered chemical management systems are different approaches with their own limitations and maintenance requirements.'
        },
        { type: 'text', text: 'Call [0406 161 308](tel:+61406161308) to discuss your site and confirm an appropriate scope before booking.' }
      ]
    },
    {
      title: 'Why Active Termites Need Prompt Assessment',
      blocks: [
        {
          type: 'cards',
          cards: [
            { title: 'Concealed timber damage', body: ['Active infestations can continue in hidden parts of a building.'] },
            { title: 'Disturbed evidence', body: ['Spraying or breaking open affected material can complicate assessment and treatment planning.'] },
            { title: 'Different building conditions', body: ['Access, moisture, construction and existing systems affect the management options.'] },
            {
              title: 'Separate structural repairs',
              body: ['Pest treatment is not a structural repair or certification; damaged building elements may need an appropriately qualified specialist.']
            }
          ]
        },
        { type: 'actions', links: [{ label: 'Get a Free Quote', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }] }
      ]
    },
    {
      id: 'methods', title: 'Professional Termite Treatment Options',
      blocks: [
        {
          type: 'cards',
          cards: [
            {
              title: 'Activity assessment',
              body: ['Identify accessible evidence, likely species and affected areas before selecting a management plan.']
            },
            {
              title: 'Monitored baiting',
              body: ['Where suitable, discuss a monitored termite bait programme and the visits needed to review activity.']
            },
            {
              title: 'Registered targeted or liquid treatments',
              body: ['Consider registered termiticides and management systems based on site conditions, label directions and confirmed authorisations.']
            },
            { title: 'Treatment monitoring', body: ['Review evidence and the response to the agreed method; further visits may be needed.'] },
            {
              title: 'Future protection planning',
              body: ['Discuss ongoing inspections and prevention measures separately from the initial active infestation treatment.']
            }
          ]
        }
      ]
    },
    {
      id: 'process', title: 'Termite Treatment Process – What’s Included',
      blocks: [
        { type: 'text', text: 'Only appropriately authorised technicians should perform pesticide treatment for timber pests.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'Identify and assess activity',
              body: ['Inspect accessible evidence, likely species, moisture and building conditions.'],
              more: { label: 'What this involves', text: ['Where framing is damaged, structural assessment is separate from pest control.'] }
            },
            {
              title: 'Explain the proposed method',
              body: ['Discuss whether monitored baiting, suitable registered termiticides or other measures fit the site.'],
              more: { label: 'What this involves', text: ['No method provides an unconditional lifetime guarantee.'] }
            },
            {
              title: 'Document treatment scope and limits',
              body: ['Explain which areas will be treated and where access is restricted.'],
              more: {
                label: 'What this involves',
                text: ['The work must comply with licence authorisations, registered product directions and applicable standards.']
              }
            },
            {
              title: 'Plan monitoring and maintenance', body: ['Set out inspection intervals and any follow-up program.'],
              more: { label: 'What this involves', text: ['Termite treatment does not restore damaged timber or remove the need for future inspections.'] }
            }
          ],
          numbered: true
        }
      ]
    },
    {
      id: 'pricing', title: 'Termite Treatment Pricing Melbourne',
      blocks: [
        {
          type: 'panel', title: 'Personalised service quote',
          body: [
            'Tell us where suspected termites or damage have appeared. Leave the area undisturbed while an appropriate assessment and treatment scope are arranged.',
            ['Extent and location of activity', 'Building construction and access', 'Management method and scope', 'Monitoring and future visits'],
            'Pricing depends on the activity identified, construction, access, treatment method and monitoring requirements.',
            '**What will the quote include?** We explain the proposed work, total amount payable, whether GST applies and any preparation requirements.',
            '**What about follow-up?** Any recommended follow-up and its cost will be explained in your proposed quote.',
            '**Specialist requirements** Appropriate timber-pest authorisation and specialist availability must be confirmed before treatment.',
            '*A personalised quote is provided before booking. Specialist availability, authorisation where required, and final pricing are confirmed before booking.'
          ],
          actions: [{ label: 'Get a Free Quote', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }]
        }
      ]
    },
    {
      blocks: [
        {
          type: 'panel', tone: 'dark', title: 'Need help with termites?',
          body: ['Discuss your property and request a personalised quote.'],
          actions: [{ label: 'Call 0406 161 308', href: 'tel:+61406161308' }, { label: 'Get a free quote', href: '#quote' }]
        }
      ]
    },
    {
      id: 'commercial', title: 'Termite treatment for Melbourne businesses',
      blocks: [
        { type: 'text', text: 'Assessment and treatment planning for commercial and managed properties' },
        {
          type: 'text',
          text: 'Suspected active termites require prompt assessment without disturbing the evidence. Appropriate treatment depends on accessible activity, construction and site conditions.'
        },
        {
          type: 'text',
          text: 'We can discuss affected areas, previous reports and treatment options. Appropriately authorised timber pest technicians and availability must be confirmed before treatment.'
        },
        { type: 'actions', links: [{ label: 'Discuss your premises', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }] },
        {
          type: 'cards',
          cards: [
            { title: 'Offices and commercial buildings', body: ['Report suspected activity and preserve evidence while assessment is arranged.'] },
            { title: 'Property managers and body corporates', body: ['Coordinate building access and communication around the proposed scope.'] },
            {
              title: 'Warehouses and commercial facilities',
              body: ['Discuss affected building areas, operational access and separate structural assessment requirements.']
            },
            {
              title: 'Monitoring and future protection',
              body: ['Discuss treatment monitoring and longer-term termite management as separate elements of the proposed plan.']
            },
            {
              title: 'Flexible commercial appointments',
              body: ['Discuss your operating hours and site access when requesting a quote. After-hours and weekend appointments are subject to availability. Contact us to discuss your premises.']
            }
          ]
        },
        { type: 'links', links: [{ label: 'Explore commercial pest management', href: '/services/commercial-pest-control' }] }
      ]
    },
    {
      id: 'preparation', title: 'Before a termite treatment assessment.',
      blocks: [
        { type: 'text', text: 'Do not disturb suspected termite activity or apply household sprays; retain previous reports if available.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'Before the visit',
              body: [
                [
                  'Do not break open active galleries or spray suspected termites.',
                  'Share past inspection and treatment reports.',
                  'Provide access to suspected areas where safe.',
                  'Inform the technician about pets, wells, drains and sensitive areas.'
                ]
              ]
            },
            {
              title: 'After the visit',
              body: [
                [
                  'Follow the agreed monitoring and inspection schedule.',
                  'Keep treatment and warranty documentation where supplied.',
                  'Repair leaks and conducive conditions.',
                  'Arrange structural assessment if timber integrity is in doubt.'
                ]
              ]
            }
          ]
        },
        {
          type: 'panel', title: 'Manage moisture and ongoing termite risk.',
          body: [
            [
              '**Arrange regular inspections:** Maintain regular termite inspections.',
              '**Address moisture problems:** Reduce moisture and timber-to-soil contact.',
              '**Keep inspection zones accessible:** Protect access to monitoring or treatment zones.',
              '**Maintain treatment documentation:** Check that renovations do not compromise management systems.'
            ]
          ]
        }
      ]
    },
    {
      id: 'species', title: 'Understand termite activity and treatment options',
      blocks: [
        { type: 'text', text: 'Treatment cannot be selected responsibly on a photograph alone.' },
        {
          type: 'cards',
          cards: [
            { title: 'Is activity current?', body: ['Live termites and older damage do not automatically require the same intervention.'] },
            { title: 'How is the building constructed?', body: ['Slab, suspended timber flooring, extensions and retaining walls change access.'] },
            { title: 'Is moisture present?', body: ['Leaks and concealed damp areas can contribute to termite risk.'] },
            {
              title: 'What has been used before?',
              body: ['Previous barrier records and bait stations need to be assessed before proposing new work.']
            }
          ]
        }
      ]
    },
    {
      title: 'Understanding the treatment options.',
      blocks: [
        { type: 'text', text: 'Termite work should not be sold as one standard chemical package for every building.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'Monitored baiting',
              body: ['Where suitable, termite baiting aims to manage activity through carefully positioned and checked bait systems. It requires correct identification, placement and an agreed monitoring plan. The process and timeframes vary according to the species, activity and system used.']
            },
            {
              title: 'Registered liquid systems',
              body: ['Some properties may be suited to professionally installed chemical soil management measures. Coverage depends on construction, access, drainage, soil conditions and product directions. A perimeter application is not a universal substitute for finding and assessing active termites.']
            },
            {
              title: 'Treatment does not equal repair',
              body: ['Stopping activity does not restore the strength of damaged floor joists, wall frames or other structural elements. A registered building professional or engineer may need to evaluate the building separately. Do not accept a pest quote that silently bundles unrelated structural assurances.']
            },
            {
              title: 'After the initial work',
              body: ['Monitoring and inspections matter after termite treatment. System instructions may call for later checks, maintenance and restrictions around excavation or landscaping. Ask what has been installed, which areas remain untreated and what future costs could apply.']
            }
          ]
        }
      ]
    },
    {
      title: 'Evidence worth preserving before treatment.',
      blocks: [
        { type: 'text', text: 'Live termites, mud tubes and suspicious timber damage are useful evidence to preserve for assessment.' },
        {
          type: 'cards',
          cards: [
            { title: 'Live termites in timber', body: ['Do not disturb activity or apply a household spray before assessment.'] },
            { title: 'Fresh mud leads', body: ['New shelter tubes can help identify routes and possible treatment areas.'] },
            { title: 'Damaged framing', body: ['Termite management and structural repair require different professionals.'] },
            { title: 'Existing stations', body: ['Current bait and monitoring systems must be reviewed before any new proposal.'] }
          ]
        }
      ]
    },
    {
      title: 'Why DIY termite treatments often fail',
      blocks: [
        {
          type: 'text',
          text: 'Household sprays can disturb evidence and may not address concealed activity. Leave suspected termites undisturbed and arrange an appropriately authorised timber pest assessment.'
        },
        { type: 'subheading', text: 'Questions worth asking before accepting a quote.' },
        { type: 'text', text: 'Treatment and ongoing protection are separate considerations; the proposed plan should explain both where relevant.' },
        { type: 'text', text: 'Contact us to discuss an appropriate plan and the proposed scope for your property.' },
        {
          type: 'cards',
          cards: [
            { title: 'What is the objective?', body: ['Managing active termites or reducing future entry—or both?'] },
            { title: 'What will be covered?', body: ['The physical treatment zones and inaccessible areas.'] },
            { title: 'Who is authorised?', body: ['Appropriate Victorian licensing for timber pest pesticide work.'] },
            { title: 'What happens next?', body: ['Monitoring, ongoing cost and inspection responsibilities.'] }
          ]
        }
      ]
    },
    {
      id: 'faqs', title: 'Frequently asked questions',
      blocks: [
        { type: 'text', text: 'Useful information before arranging a service.' },
        {
          type: 'faqs',
          items: [
            {
              question: 'How much does termite treatment cost in Melbourne?',
              answer: ['A personalised quote is provided before booking. Specialist availability, authorisation where required, and final pricing are confirmed before booking. Pricing depends on the activity identified, construction, access, treatment method and monitoring requirements. We confirm the scope and price before booking.']
            },
            { question: 'Should I spray termites I can see?', answer: ['No. Leave activity undisturbed and request qualified inspection.'] },
            {
              question: 'Is termite baiting better than a barrier?',
              answer: ['Neither method is universally best. Species, building access and the management objective determine suitability.']
            },
            { question: 'Does termite treatment fix damaged timber?', answer: ['No. Repairs and structural assessment are separate.'] },
            {
              question: 'Can termites return after treatment?',
              answer: ['Yes. Management systems have limitations and require maintenance and inspection.']
            },
            {
              question: 'Do termite treatments have warranties?',
              answer: ['Any provider warranty must be explained in writing, including conditions and exclusions. We do not publish an unverified guarantee.']
            },
            {
              question: 'Do I need a specific licence?',
              answer: ['Pesticide treatment of timber pests requires the correct Victorian pest control authorisation.']
            }
          ]
        },
        {
          type: 'panel', title: 'Have a question?', body: ['Speak with our team or request your personalised quote.'],
          actions: [{ label: 'Get a free quote', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }]
        },
        {
          type: 'text',
          text: 'Technical reference: [official Australian or Victorian guidance](https://www.health.vic.gov.au/environmental-health/pest-control-licence-applications).'
        }
      ]
    },
    {
      title: 'Professional termite treatment across Melbourne',
      blocks: [
        {
          type: 'text',
          text: 'We welcome residential and commercial termite treatment enquiries throughout metropolitan Melbourne. Specialist services and appointment availability are subject to confirmation. Choose your suburb to explore local pest control services.'
        },
        { type: 'areas' },
        { type: 'suburb-checker' }
      ]
    },
    {
      title: 'Other pest control services',
      blocks: [
        { type: 'text', text: 'Explore other treatment guides. Specialist availability and relevant authorisations are confirmed before booking.' },
        { type: 'other-services' }
      ]
    },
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
                { label: 'Property managers and strata', href: '/services/commercial-property-manager-pest-control' },
                { label: 'Warehouses and logistics', href: '/services/commercial-warehouse-pest-control' },
                { label: 'Offices and retail', href: '/services/commercial-office-retail-pest-control' },
                { label: 'Restaurants and cafes', href: '/services/commercial-restaurant-pest-control' },
                { label: 'Childcare centres', href: '/services/commercial-childcare-pest-control' },
                { label: 'Hotels and accommodation', href: '/services/commercial-hotel-pest-control' },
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
    title: 'Request a Termite Treatment Quote',
    text: ['Tell us where you have found suspected termites, mud tubes or damaged timber. Leave the area undisturbed and arrange an assessment.'],
    small: ['Personalised quotes · Metropolitan Melbourne', 'Appointments and service scope subject to confirmation.'],
    asideTitle: 'Tell us about your pest problem.',
    aside: [
      'We will discuss your site, explain the next step and confirm the proposed quote before any work.',
      'Use the form on this page or call us directly.'
    ],
    formTitle: 'Request your pest control quote.', formText: 'Leave your details and we’ll contact you to discuss your enquiry.',
    formCall: 'Prefer to talk? [Call 0406 161 308](tel:+61406161308)',
    formPrivacy: 'We use your details to respond to your enquiry. Read our [privacy information](/content/privacy-policy).',
    service: 'Termite Treatments'
  },
  related: [
    { label: 'Termite inspections', href: '/services/termite-inspections' },
    { label: 'Termite prevention', href: '/services/termite-prevention' },
    { label: 'Management systems', href: '/services/termite-barriers' }
  ]
};
