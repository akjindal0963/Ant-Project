import { PageContent } from '../page-content.model';

export const page: PageContent = {
  label: 'Food manufacturing', parent: { label: 'Commercial pest control', href: '/services/commercial-pest-control' },
  title: 'Food Manufacturing Pest Management Melbourne',
  seoTitle: 'Food Manufacturing Pest Management Melbourne | A1 Termite & Pest Control',
  metaDescription: 'Food processing pest management Melbourne — targeted treatments, preventative monitoring, flexible scheduling and site-specific commercial quotations for food manufacturing and processing facilities.',
  hero: {
    lead: 'Commercial pest management for Melbourne food processing, packaging and manufacturing facilities, with site-specific treatment, monitoring, service records and tailored quotations.',
    text: 'One-off treatments, scheduled pest management and clear site-specific quotations.'
  },
  sections: [
    {
      title: 'Professional pest management for food processing, packaging and manufacturing facilities',
      blocks: [
        {
          type: 'text',
          text: 'Food production can involve hygiene zones, raw material stores, packaging lines and site-specific audit requirements. The proposed service must fit the facility food safety programme, production access and agreed monitoring and reporting scope.'
        },
        {
          type: 'text',
          text: 'A1 provides professional pest management solutions across metropolitan Melbourne, with targeted treatment, proactive pest prevention and coordinated servicing tailored to your business. We agree the scope and site requirements before work begins.'
        },
        {
          type: 'actions',
          links: [{ label: 'Request a commercial quote', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }]
        },
        {
          type: 'panel', title: 'Service options for your business',
          body: [
            [
              'Targeted one-off pest treatment',
              'Tailored pest monitoring programmes',
              'Site-specific quotations and service documentation',
              'Coordinated multi-site pest management'
            ]
          ]
        }
      ]
    },
    {
      title: 'Premises we service',
      blocks: [
        {
          type: 'text',
          text: 'Professional pest management for a wide range of food manufacturing and processing facilities. Each service is tailored to the site layout, pest activity and operational requirements.'
        },
        {
          type: 'cards',
          cards: [
            { title: 'Food processing facilities', body: ['Production, ingredient handling, storage and waste routes.'] },
            { title: 'Packaging and distribution', body: ['Packaging, finished goods, loading and dispatch.'] },
            { title: 'Ingredient and dry goods storage', body: ['Receiving, stock rotation and accessible inspection points.'] },
            { title: 'Multi-zone facilities', body: ['Separate hygiene zones and restricted production areas.'] },
            { title: 'Dairy and beverage production', body: ['Ingredient handling, processing zones, equipment, moisture and dispatch areas.'] },
            { title: 'Commercial bakeries and dry-food manufacturing', body: ['Raw material storage, production lines, packaging and dry goods.'] },
            {
              title: 'Cold storage and food packaging facilities',
              body: ['Temperature-controlled stores, packaging areas, loading interfaces and hygiene restrictions.']
            }
          ]
        }
      ]
    },
    {
      title: 'Common pest risks',
      blocks: [
        { type: 'text', text: 'Understand the sources of pest pressure and potential impacts on your premises, assets and day-to-day operations.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'Incoming materials',
              body: ['Deliveries may introduce pests; follow receiving and isolation procedures if activity is suspected.']
            },
            { title: 'Production equipment', body: ['Warmth, moisture and shelter may support activity; restrictions vary by zone.'] },
            { title: 'Perimeter and loading', body: ['Doors, gaps, waste and vegetation may contribute to entry.'] },
            { title: 'Storage and stock rotation', body: ['Dense inventory and inaccessible areas can complicate detection.'] },
            {
              title: 'Stored-product pest assessment',
              body: ['Investigate evidence of insect activity in accessible stored ingredients and packaging; confirm pest identification and scope before treatment.']
            },
            {
              title: 'Food contamination and hygiene risks',
              body: ['Coordinate response to reported activity with site food safety procedures, including affected stock and restricted production areas.']
            }
          ],
          columns: 3
        }
      ]
    },
    {
      title: 'Commercial pest control services for food manufacturing and processing facilities',
      blocks: [
        {
          type: 'text',
          text: 'Explore our full range of pest management services. We recommend the treatments relevant to your premises, pest activity and operational requirements rather than treating every pest as part of a standard visit.'
        },
        {
          type: 'group', label: 'Everyday pest management', title: 'General commercial pest control',
          text: 'Target common pest activity around production zones, ingredient storage, packaging and loading areas.',
          links: [
            {
              label: 'General pest control', href: '/services/general-pest-control',
              text: 'Site-specific treatments for selected common pests, with scope agreed for your premises.'
            },
            {
              label: 'Ant control', href: '/services/ant-control',
              text: 'Investigate trails, nesting activity, moisture and food sources around production zones, ingredient storage, packaging and loading areas.'
            },
            {
              label: 'Cockroach control', href: '/services/cockroach-control',
              text: 'Assess species, including German cockroaches where present, and harbourages around accessible equipment, drains and moisture-prone areas.'
            },
            {
              label: 'Spider control', href: '/services/spider-control',
              text: 'Assess activity around loading interfaces, storage and external sheltered areas and select suitable treatment.'
            },
            {
              label: 'Silverfish control', href: '/services/silverfish-control',
              text: 'Investigate activity in packaging stores, records and moisture-prone areas.'
            },
            {
              label: 'Millipede control', href: '/services/millipede-control',
              text: 'Assess recurring entry from moist exterior areas and recommend suitable prevention.'
            }
          ]
        },
        {
          type: 'group', label: 'Property and asset protection', title: 'Rodents and timber pests',
          text: 'Address rodent activity and timber pest concerns with inspection, monitoring and appropriate specialist treatment.',
          links: [
            {
              label: 'Rat and mouse control', href: '/services/rodent-control',
              text: 'Assess perimeter, receiving areas and agreed secured monitoring points; plan appropriate secured control, monitoring and entry-point advice.'
            },
            {
              label: 'Termite inspections', href: '/services/termite-inspections',
              text: 'Inspect accessible timber and structural areas for signs of activity within an agreed inspection scope.'
            },
            {
              label: 'Termite treatment', href: '/services/termite-treatment',
              text: 'Assess confirmed or suspected termite activity and agree suitable treatment options for the building.'
            },
            {
              label: 'Termite prevention', href: '/services/termite-prevention',
              text: 'Discuss termite management systems, inspection intervals and practical risk reduction.'
            },
            {
              label: 'Pre-purchase timber pest inspections', href: '/services/pre-purchase-inspection',
              text: 'For relevant property acquisitions, confirm specialist inspection suitability, scope and reporting before booking.'
            }
          ]
        },
        {
          type: 'group', label: 'Pest-specific solutions', title: 'Specialist indoor treatments',
          text: 'Available where relevant to the premises. Treatment planning accounts for food-contact precautions, hygiene zoning and production restrictions.',
          links: [
            {
              label: 'Bed bug treatment', href: '/services/bed-bug-control',
              text: 'Investigate suspected activity in staff amenities, textiles and other affected non-production spaces; agree preparation, access and follow-up.'
            },
            {
              label: 'Flea and tick control', href: '/services/flea-control',
              text: 'Assess affected indoor or outdoor areas, suitable methods and any required preparation.'
            },
            {
              label: 'Carpet beetle control', href: '/services/carpet-beetle-control',
              text: 'Identify activity around relevant carpets, fabrics and stored materials.'
            },
            {
              label: 'End-of-lease pest control', href: '/services/end-of-lease-pest-control',
              text: 'For applicable tenancy handovers, confirm the pest concern and agreed treatment requirements.'
            }
          ]
        },
        {
          type: 'group', label: 'External and specialist management', title: 'Outdoor and specialist services',
          text: 'Assess reported activity around external perimeters, waste areas and loading interfaces. Confirm legal requirements, access and specialist suitability before booking.',
          links: [
            {
              label: 'Wasp nest management', href: '/services/wasp-control',
              text: 'Assess suspected nests around outdoor areas and entrances; agree appropriate access restrictions.'
            },
            {
              label: 'Bee swarms and colonies', href: '/services/bee-management',
              text: 'Identify the issue and arrange appropriate lawful management or specialist referral.'
            },
            {
              label: 'Possum management', href: '/services/possum-management',
              text: 'Assess roof-space concerns and arrange lawful management or referral as appropriate.'
            },
            {
              label: 'Mealybug control', href: '/services/mealybug-control',
              text: 'Assess activity on relevant indoor or outdoor plants and confirm suitable options.'
            }
          ]
        },
        {
          type: 'text',
          text: '**Need help choosing a service for your business?** Tell us about the affected areas, pest activity and operational requirements. We will discuss an appropriate site-specific treatment or ongoing programme.'
        },
        {
          type: 'actions',
          links: [{ label: 'Request a commercial quote', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }]
        }
      ]
    },
    {
      title: 'Our pest management process',
      blocks: [
        { type: 'text', text: 'A structured approach aligned with your premises and operating requirements.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'Inspect and assess',
              body: ['Review pest sightings, site layout and affected areas, including incoming materials and production equipment.']
            },
            { title: 'Agree the scope', body: ['Confirm treatment methods, access, preparation, service frequency and the quotation before work.'] },
            {
              title: 'Carry out agreed service',
              body: ['Coordinate timing and restrictions with the responsible site contact, taking account of hygiene zoning.']
            },
            { title: 'Monitor and review', body: ['Discuss activity, findings, preventative recommendations, agreed records and follow-up needs.'] }
          ],
          numbered: true
        }
      ]
    },
    {
      title: 'Planning pest control around your operations',
      blocks: [
        { type: 'text', text: 'Our service planning takes account of your operating hours, access, sensitive areas and documentation requirements.' },
        {
          type: 'cards',
          cards: [
            { title: 'Hygiene zoning', body: ['Confirm restricted areas, food-contact precautions and product approval requirements.'] },
            { title: 'Production scheduling', body: ['Coordinate suitable service windows with production and sanitation teams.'] },
            {
              title: 'Audit and documentation',
              body: ['Provide precise monitoring and reporting specifications; suitability is confirmed before booking, without audit guarantees.']
            },
            { title: 'Corrective recommendations', body: ['Discuss entry-point repairs, stock handling, sanitation and waste practices.'] },
            {
              title: 'Integrated pest management (IPM)',
              body: ['Combine inspection, prevention, monitoring and targeted treatment based on site conditions and findings.']
            },
            {
              title: 'Corrective action and audit records',
              body: ['Provide agreed monitoring observations, service documentation and practical corrective recommendations; confirm specific audit requirements before accepting work.']
            }
          ]
        }
      ]
    },
    {
      title: 'Ongoing commercial pest management options',
      blocks: [
        {
          type: 'text',
          text: 'Regular assessment can help identify recurring activity and guide prevention. Agree the service frequency and inclusions based on site risk.'
        },
        {
          type: 'cards',
          cards: [
            { title: 'One-off treatment', body: ['Targeted assessment and an agreed treatment for a specific pest problem.'] },
            {
              title: 'Scheduled management',
              body: ['Tailored recurring inspections, monitoring, targeted treatment and service records, with frequency agreed for your site.']
            },
            {
              title: 'Multi-site arrangements',
              body: ['Coordinated multi-site pest management with individual scopes, access, schedules and reporting.']
            }
          ],
          columns: 3
        },
        {
          type: 'actions',
          links: [{ label: 'Discuss your business requirements', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }]
        }
      ]
    },
    {
      title: 'Why choose A1 for food manufacturing?',
      blocks: [
        {
          type: 'text',
          text: 'Professional commercial pest management tailored to food manufacturing and processing facilities. The precise service inclusions, frequency and documentation are confirmed in your quotation.'
        },
        {
          type: 'cards',
          cards: [
            { title: 'Site-specific risk assessment', body: ['Review accessible production, storage, hygiene zones and entry points.'] },
            { title: 'Integrated pest management programme', body: ['Combine prevention, monitoring and appropriate targeted treatment.'] },
            { title: 'Production-aware scheduling', body: ['Coordinate access and treatment restrictions with production and sanitation teams.'] },
            { title: 'Monitoring and service documentation', body: ['Agree device records, service reports and food safety documentation.'] },
            { title: 'Corrective action recommendations', body: ['Identify practical exclusion, storage, sanitation and waste improvements.'] },
            { title: 'Multi-site service coordination', body: ['Agree individual facility scopes and reporting requirements.'] }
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
      title: 'Commercial pest control pricing',
      blocks: [
        {
          type: 'text',
          text: 'Pricing for food processing, packaging and manufacturing facilities depends on the site and agreed service scope. Key quotation factors include:'
        },
        {
          type: 'list',
          items: [
            'Production layout, hygiene zoning and access',
            'Pest activity, monitoring scope and product requirements',
            'Service frequency, audit specifications and records'
          ]
        },
        {
          type: 'text',
          text: 'Discuss relevant credentials, required records and specific site requirements before booking. [About A1](/content/about-us) · [Our service commitment](/content/service-commitment)'
        },
        {
          type: 'panel', label: 'Commercial pest control', title: 'Tailored quotation',
          body: ['Clear site-specific scope and pricing before work begins.'],
          actions: [{ label: 'Get a free commercial quote', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }]
        }
      ]
    },
    {
      title: 'Food Manufacturing Pest Management FAQs',
      blocks: [
        { type: 'text', text: 'Practical answers for your premises and service requirements.' },
        {
          type: 'faqs',
          items: [
            {
              question: 'Can you meet our food safety audit requirements?',
              answer: ['Provide the precise requirements and records. We confirm suitability and limitations before accepting work; audit outcomes are not guaranteed.']
            },
            {
              question: 'Can you treat during production?',
              answer: ['This depends on treatment, hygiene zone and site procedures; agree appropriate timing and restrictions.']
            },
            {
              question: 'Do you offer scheduled monitoring?',
              answer: ['Discuss risk-based monitoring, locations, intervals and review arrangements.']
            },
            {
              question: 'Can you assist with stored-product insects?',
              answer: ['Provide evidence and affected material details; confirm identification and specialist requirements first.']
            },
            {
              question: 'What documentation can you provide?',
              answer: ['Provide your required reports, product information and monitoring records for scope confirmation.']
            },
            {
              question: 'Can you coordinate with our quality team?',
              answer: ['Yes, clarify site procedures, access and reporting with the nominated contact.']
            },
            {
              question: 'Do you cover my suburb?',
              answer: [
                'We welcome enquiries across metropolitan Melbourne, subject to service availability. Search your suburb or contact us to confirm coverage.',
                '[Search your suburb](#suburb-checker)'
              ]
            }
          ]
        },
        {
          type: 'panel', title: 'Have a question?', body: ['Speak with our team or request a personalised quotation.'],
          actions: [{ label: 'Get a free quote', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }]
        }
      ]
    },
    {
      title: 'Commercial pest control across Melbourne',
      blocks: [
        { type: 'text', text: 'Explore our Melbourne service areas by region or search your suburb below.' },
        { type: 'areas' },
        {
          type: 'links',
          links: [{ label: 'View all service areas', href: '/content/service-areas' }, { label: 'Search your suburb', href: '#suburb-checker' }]
        }
      ]
    },
    { blocks: [{ type: 'suburb-checker' }] },
    {
      title: 'Other commercial industries we service',
      blocks: [
        { type: 'text', text: 'Explore our dedicated industry pages or return to the commercial overview.' },
        {
          type: 'links',
          links: [
            { label: 'All commercial services', href: '/services/commercial-pest-control' },
            { label: 'Restaurant & Cafe Pest Control', href: '/services/commercial-restaurant-pest-control' },
            { label: 'Warehouse & Logistics Pest Control', href: '/services/commercial-warehouse-pest-control' },
            { label: 'Childcare Centre Pest Control', href: '/services/commercial-childcare-pest-control' },
            { label: 'School & Education Facility Pest Control', href: '/services/commercial-school-pest-control' },
            { label: 'Office & Retail Pest Control', href: '/services/commercial-office-retail-pest-control' },
            { label: 'Property Manager & Strata Pest Control', href: '/services/commercial-property-manager-pest-control' },
            { label: 'Hotel & Accommodation Pest Control', href: '/services/commercial-hotel-pest-control' }
          ]
        }
      ]
    }
  ],
  quote: {
    title: 'Protect your business with a tailored pest management plan',
    text: ['Tell us about your premises, pest activity, operating hours and any access or reporting requirements. Request a site-specific quote for food processing, packaging and manufacturing facilities.'],
    formTitle: 'Request a free quote', formText: 'Tell us about your business, affected areas and pest concerns.',
    formPrivacy: 'Read our [privacy information](/content/privacy-policy).', service: 'Commercial Pest Control'
  }
};
