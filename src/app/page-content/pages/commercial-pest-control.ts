import { PageContent } from '../page-content.model';

export const page: PageContent = {
  pageNumber: 5, label: 'Commercial Pest Control', title: 'Commercial pest control Melbourne',
  seoTitle: 'Commercial pest control Melbourne | A1 Termite & Pest Control',
  metaDescription: 'Targeted pest management for Melbourne businesses, planned around your premises and operations.',
  hero: {
    lead: 'Targeted pest management for Melbourne businesses, planned around your premises and operations.',
    text: 'Request a personalised quote with clear treatment scope and upfront pricing.'
  },
  sections: [
    {
      title: 'Industries we service',
      blocks: [
        {
          type: 'text',
          text: 'Commercial pest management should fit your premises, operating hours and risk profile. Explore our industry-specific services and enquire about a tailored programme.'
        },
        {
          type: 'cards',
          cards: [
            {
              title: 'Restaurants and cafes',
              body: ['Target food preparation areas, drains, deliveries, waste storage and pest activity. Plan access, monitoring and service timing around kitchen operations.'],
              links: [{ label: 'Explore industry service', href: '/services/commercial-restaurant-pest-control' }]
            },
            {
              title: 'Warehouses and logistics',
              body: ['Assess loading docks, stock, packaging, storage areas and access points to address pest pressure across the premises.'],
              links: [{ label: 'Explore industry service', href: '/services/commercial-warehouse-pest-control' }]
            },
            {
              title: 'Childcare centres',
              body: ['Discuss sensitive areas, occupancy, access restrictions and suitable scheduling before agreeing on treatment.'],
              links: [{ label: 'Explore industry service', href: '/services/commercial-childcare-pest-control' }]
            },
            {
              title: 'Schools and education facilities',
              body: ['Consider classrooms, canteens, waste areas, grounds and coordination with facilities staff.'],
              links: [{ label: 'Explore industry service', href: '/services/commercial-school-pest-control' }]
            },
            {
              title: 'Offices and retail',
              body: ['Plan targeted assessment and treatment around staff, customer access, stockrooms and operating hours.'],
              links: [{ label: 'Explore industry service', href: '/services/commercial-office-retail-pest-control' }]
            },
            {
              title: 'Property managers and strata',
              body: ['Coordinate tenant access, common areas, recurring complaints and individual scopes across properties.'],
              links: [{ label: 'Explore industry service', href: '/services/commercial-property-manager-pest-control' }]
            },
            {
              title: 'Hotels and accommodation',
              body: ['Address general pest activity and bed bug concerns with appropriate room access and coordination.'],
              links: [{ label: 'Explore industry service', href: '/services/commercial-hotel-pest-control' }]
            },
            {
              title: 'Food manufacturing',
              body: ['Confirm site-specific hygiene, documentation, monitoring and treatment requirements before agreeing on a service.'],
              links: [{ label: 'Explore industry service', href: '/services/commercial-food-manufacturing-pest-control' }]
            },
            {
              title: 'Healthcare and aged care enquiries',
              body: ['Assess suitability, sensitive-area precautions, operational requirements and any specialist qualifications before accepting work.'],
              links: [{ label: 'Discuss your site requirements', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }]
            }
          ],
          columns: 3
        },
        {
          type: 'actions',
          links: [{ label: 'Request a commercial quote', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }]
        }
      ]
    },
    {
      title: 'Complete commercial pest service directory',
      blocks: [
        { type: 'text', text: 'Select the relevant pest service and confirm the scope for your premises.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'General pest control', body: ['Choose a service to explore the treatment scope and preparation requirements.'],
              links: [
                { label: 'General pest control', href: '/services/general-pest-control' },
                { label: 'Ant control', href: '/services/ant-control' },
                { label: 'Cockroach control', href: '/services/cockroach-control' },
                { label: 'Spider control', href: '/services/spider-control' },
                { label: 'Silverfish control', href: '/services/silverfish-control' }
              ]
            },
            {
              title: 'Rodents and timber pests',
              body: ['Choose a service to explore the treatment scope and preparation requirements.'],
              links: [
                { label: 'Rat and mouse control', href: '/services/rodent-control' },
                { label: 'Termite inspections', href: '/services/termite-inspections' },
                { label: 'Termite treatment', href: '/services/termite-treatment' },
                { label: 'Termite prevention', href: '/services/termite-prevention' },
                { label: 'Pre-purchase timber pest inspection', href: '/services/pre-purchase-inspection' }
              ]
            },
            {
              title: 'Specialist indoor treatments',
              body: ['Choose a service to explore the treatment scope and preparation requirements.'],
              links: [
                { label: 'Bed bug treatment', href: '/services/bed-bug-control' },
                { label: 'Carpet beetle control', href: '/services/carpet-beetle-control' },
                { label: 'Flea and tick control', href: '/services/flea-control' },
                { label: 'End-of-lease pest control', href: '/services/end-of-lease-pest-control' }
              ]
            },
            {
              title: 'Outdoor and specialist services',
              body: ['Choose a service to explore the treatment scope and preparation requirements.'],
              links: [
                { label: 'Wasp removal', href: '/services/wasp-control' },
                { label: 'Bee management', href: '/services/bee-management' },
                { label: 'Possum management', href: '/services/possum-management' },
                { label: 'Mealybug control', href: '/services/mealybug-control' },
                { label: 'Millipede control', href: '/services/millipede-control' }
              ]
            }
          ]
        }
      ]
    },
    {
      title: 'Commercial pest control services',
      blocks: [
        {
          type: 'text',
          text: 'Choose the appropriate service for your premises, from targeted pest treatments to preventative monitoring and management.'
        },
        {
          type: 'group', label: 'Workplace and facility protection', title: 'General commercial pest control',
          text: 'Target common pests around work areas, entrances, staff facilities and storage.',
          links: [
            { label: 'Ant control', href: '/services/ant-control', text: 'Recurring trails and likely sources around kitchens and entrances.' },
            { label: 'Cockroach control', href: '/services/cockroach-control', text: 'Targeted assessment around equipment, food areas and drains.' },
            { label: 'Spider control', href: '/services/spider-control', text: 'Address activity near entrances, storage and loading areas.' },
            { label: 'Silverfish control', href: '/services/silverfish-control', text: 'Assess damp areas, paper records and stored materials.' },
            { label: 'General pest control', href: '/services/general-pest-control', text: 'An agreed treatment scope for selected common pests.' },
            {
              label: 'Millipede control', href: '/services/millipede-control',
              text: 'Assessment and advice for recurring entry and moisture conditions.'
            }
          ]
        },
        {
          type: 'group', label: 'Property and stock protection', title: 'Rodents and timber pests',
          text: 'Assess activity that can affect stock, access points and timber structures.',
          links: [
            {
              label: 'Rat and mouse control', href: '/services/rodent-control',
              text: 'Inspection, monitoring, suitable secured control and entry-point advice.'
            },
            { label: 'Termite inspections', href: '/services/termite-inspections', text: 'Assess accessible areas of commercial structures.' },
            { label: 'Termite treatment', href: '/services/termite-treatment', text: 'Treatment options based on findings and site conditions.' },
            { label: 'Termite prevention', href: '/services/termite-prevention', text: 'Risk reduction, management systems and inspection advice.' }
          ]
        },
        {
          type: 'group', label: 'Targeted pest management', title: 'Specialist indoor treatments',
          text: 'Specific pests may need dedicated preparation, access arrangements or repeat visits.',
          links: [
            { label: 'Bed bug treatment', href: '/services/bed-bug-control', text: 'Accommodation and shared facility enquiries.' },
            { label: 'Fleas and ticks', href: '/services/flea-control', text: 'Site-specific assessment and treatment where suitable.' },
            { label: 'Carpet beetles', href: '/services/carpet-beetle-control', text: 'Textiles, stored fabric and affected areas.' },
            { label: 'End-of-lease pest control', href: '/services/end-of-lease-pest-control', text: 'Tenancy handover treatment where appropriate.' }
          ]
        },
        {
          type: 'group', label: 'Premises and surrounding areas', title: 'Outdoor and specialist enquiries',
          text: 'We confirm legal requirements, service suitability and specialist availability before booking.',
          links: [
            { label: 'Wasp nest management', href: '/services/wasp-control', text: 'Assessment around entrances and outdoor customer areas.' },
            { label: 'Bee swarms and colonies', href: '/services/bee-management', text: 'Identification and specialist referral where appropriate.' },
            {
              label: 'Possums in roof spaces', href: '/services/possum-management',
              text: 'Lawful wildlife management enquiries and referral where appropriate.'
            },
            {
              label: 'Mealybugs on plants', href: '/services/mealybug-control',
              text: 'Plant pest identification and specialist advice where appropriate.'
            }
          ]
        },
        {
          type: 'text',
          text: '**Need help identifying a pest at your workplace?** Tell us about your business, affected areas and operational requirements.'
        },
        {
          type: 'actions',
          links: [{ label: 'Request a commercial quote', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }]
        }
      ]
    },
    {
      title: 'Our commercial pest management process',
      blocks: [
        { type: 'text', text: 'A structured approach to inspection, treatment, monitoring and review, aligned with your business operations.' },
        {
          type: 'cards',
          cards: [
            { title: 'Site assessment', body: ['Understand pest activity, likely entry points, sensitive areas, layout and operating constraints.'] },
            {
              title: 'Tailored treatment plan',
              body: ['Agree on treatment methods, scope, access, price, monitoring points and appropriate service frequency before proceeding.']
            },
            {
              title: 'Treatment and monitoring',
              body: ['Carry out agreed work and assess ongoing activity using the monitoring arrangements included in the programme.']
            },
            {
              title: 'Documentation and review',
              body: ['Discuss service records, findings, preventative recommendations and any adjustments or follow-up requirements.']
            }
          ],
          numbered: true
        },
        {
          type: 'actions',
          links: [{ label: 'Request a site assessment quote', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }]
        }
      ]
    },
    {
      title: 'Ongoing commercial pest management plans',
      blocks: [
        {
          type: 'text',
          text: 'Preventative servicing can help identify pest pressure and reduce recurring problems. Choose a service arrangement based on your premises and operational needs.'
        },
        {
          type: 'cards',
          cards: [
            {
              title: 'One-off pest treatment',
              body: ['A targeted assessment and agreed treatment for an identified pest problem. Ideal for isolated concerns or as the starting point for further management.']
            },
            {
              title: 'Scheduled pest management',
              body: ['Agree a tailored programme with inspection frequency, monitoring locations, targeted treatments and applicable service records based on the site\'s pest risks.']
            },
            {
              title: 'Multi-site pest management',
              body: ['Discuss coordinated service arrangements across multiple Melbourne premises, with site-specific scopes, access, schedules and reporting requirements.']
            }
          ],
          columns: 3
        },
        {
          type: 'panel', title: 'Flexible service arrangements',
          body: ['Discuss one-off, periodic or multi-site servicing, early or after-hours appointments when available, and the service records your business requires. Frequency, inclusions and follow-up terms are agreed in your quote.']
        },
        {
          type: 'actions',
          links: [{ label: 'Discuss your business requirements', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }]
        }
      ]
    },
    {
      title: 'Pest management that fits your operations',
      blocks: [
        { type: 'text', text: 'Beyond treatment, a commercial service must take account of your site requirements and day-to-day business activity.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'Scheduling around your operations',
              body: ['Discuss appropriate timing, access and occupancy. Early, late or weekend appointments are subject to availability.']
            },
            {
              title: 'Service documentation and reporting',
              body: ['Confirm the reports, monitoring records and site-specific audit requirements your business needs before agreeing a programme.']
            },
            {
              title: 'Site safety and communication',
              body: ['Identify food handling, sensitive areas, occupants and product-specific restrictions before treatment; coordinate relevant preparation and re-entry guidance.']
            },
            {
              title: 'Preventative recommendations',
              body: ['Discuss practical measures to reduce pest entry, shelter, food and water sources, with site-specific advice for your facilities team.']
            }
          ]
        },
        {
          type: 'actions',
          links: [{ label: 'Discuss your site requirements', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }]
        }
      ]
    },
    {
      title: 'Professional credentials',
      blocks: [
        { type: 'text', text: 'Ask our team for relevant business and service credentials before booking.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'Pest control licence',
              body: ['Contact us to discuss licence requirements and the documentation applicable to your proposed service.']
            },
            { title: 'Australian Business Number', body: ['Business registration details will be confirmed before launch.'] },
            { title: 'Insurance', body: ['Contact us to discuss insurance documentation required for your site onboarding.'] }
          ],
          columns: 3
        }
      ]
    },
    {
      title: 'Our commitment to your business',
      blocks: [
        { type: 'text', text: 'Clear communication, agreed service inclusions and care around your operations are central to our approach.' },
        {
          type: 'cards',
          cards: [
            { title: 'Upfront Pricing', body: ['We confirm the treatment inclusions, price and relevant preparation before proceeding.'] },
            { title: 'Business-Conscious Treatments', body: ['We plan around staff, customers, food handling, sensitive areas and site access.'] },
            {
              title: 'Prevention & Follow-up Support',
              body: ['We explain prevention advice and any recommended monitoring or further visits. Follow-up inclusions depend on your agreed quote.']
            }
          ],
          columns: 3
        },
        {
          type: 'actions',
          links: [{ label: 'Get a personalised pest control quote', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }]
        }
      ]
    },
    {
      title: 'Customer feedback',
      blocks: [
        { type: 'text', text: 'Have we carried out work at your business? We welcome feedback about your experience.' },
        { type: 'actions', links: [{ label: 'Call 0406 161 308', href: 'tel:+61406161308' }] }
      ]
    },
    {
      title: 'Commercial pest control pricing',
      blocks: [
        {
          type: 'text',
          text: 'Every business has different pest risks, site conditions and operational requirements. We provide a tailored quote with a clear scope before any work begins.'
        },
        {
          type: 'list',
          items: [
            'Property type, site size and layout.',
            'Pest activity, treatment scope and access requirements.',
            'Service frequency, monitoring and reporting requirements.',
            'Single-site or coordinated multi-site arrangements.'
          ]
        },
        { type: 'text', text: 'Tell us what your business needs so we can discuss a suitable service and quotation.' },
        {
          type: 'panel', label: 'Commercial pest management', title: 'Tailored quotation',
          body: ['One-off treatment or an ongoing service programme, based on the actual requirements of your premises.'],
          actions: [{ label: 'Get a free commercial quote', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }]
        }
      ]
    },
    {
      title: 'Commercial pest control FAQs',
      blocks: [
        { type: 'text', text: 'Answers to common questions about commercial pest control, pricing, service schedules and site requirements.' },
        {
          type: 'faqs',
          items: [
            {
              question: 'How much does commercial pest control cost?',
              answer: ['Commercial pricing is quotation-based and depends on the premises, pest risks, treatment scope, monitoring and service frequency. We explain the proposed inclusions and price before you book.']
            },
            {
              question: 'Do you offer regular pest management contracts?',
              answer: ['We can discuss scheduled inspections, monitoring, targeted treatments and service arrangements tailored to your business. The frequency and inclusions are confirmed in your quotation.']
            },
            {
              question: 'Can you work outside our business hours?',
              answer: ['Early, late or weekend appointments may be available. Tell us your operating hours, access arrangements and sensitive areas so we can discuss suitable timing.']
            },
            {
              question: 'Can you service multiple business locations?',
              answer: ['Yes, multi-site enquiries are welcome. We discuss each location\'s needs, access, service scope and reporting before agreeing a coordinated programme.']
            },
            {
              question: 'Do you provide service reports and monitoring records?',
              answer: ['Tell us the documentation and reporting requirements of your business before booking. We confirm what records can be provided and whether any specific audit requirements can be met.']
            },
            {
              question: 'Can you service food businesses, schools and childcare centres?',
              answer: ['We assess site-specific requirements, access, sensitive areas, hygiene and treatment suitability before agreeing the service. Specialist requirements are confirmed before booking.']
            },
            {
              question: 'Will treatment disrupt our operations?',
              answer: ['We plan access and timing with your team. Preparation and restrictions depend on the treatment and product used, and we explain the relevant precautions and re-entry requirements.']
            },
            {
              question: 'Can I request urgent pest control?',
              answer: ['Contact us with the affected areas and nature of the problem. Urgent and same-day availability depends on scheduling, access and the treatment required.']
            },
            {
              question: 'Do you cover my suburb?',
              answer: [
                'We service metropolitan Melbourne subject to service availability. Use our suburb checker or contact us to confirm your site address.',
                '[Search your suburb](#suburb-checker)'
              ]
            },
            {
              question: 'What if pest activity continues after treatment?',
              answer: ['Contact us with details of the activity and affected areas. We discuss the next steps, monitoring or further treatment in accordance with the agreed service scope and applicable terms.']
            }
          ]
        },
        {
          type: 'panel', title: 'Have a question about your business?',
          body: ['Speak with our team to discuss your premises or request a tailored quotation.'],
          actions: [{ label: 'Get a free quote', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }]
        }
      ]
    },
    {
      title: 'Professional pest control across Melbourne',
      blocks: [
        {
          type: 'text',
          text: 'We provide residential and commercial pest control throughout metropolitan Melbourne, subject to service availability.'
        },
        { type: 'areas' },
        {
          type: 'links',
          links: [{ label: 'View all service areas', href: '/content/service-areas' }, { label: 'Search your suburb', href: '#suburb-checker' }]
        }
      ]
    },
    { blocks: [{ type: 'suburb-checker' }] }
  ],
  quote: {
    title: 'Protect your business with a tailored pest management plan',
    text: ['Whether you need a one-off treatment, scheduled pest management or coordinated servicing across multiple premises, contact our team to discuss your business and request a clear, site-specific quote.'],
    formTitle: 'Request a free quote', formText: 'Tell us about your property and pest concerns.',
    formPrivacy: 'Read our [privacy information](/content/privacy-policy).', service: 'Commercial Pest Control'
  },
  related: [
    { label: 'Rodent control', href: '/services/rodent-control' },
    { label: 'Cockroach control', href: '/services/cockroach-control' },
    { label: 'Ant control', href: '/services/ant-control' },
    { label: 'Contact', href: '/contact' }
  ]
};
