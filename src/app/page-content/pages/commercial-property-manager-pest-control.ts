import { PageContent } from '../page-content.model';

export const page: PageContent = {
  label: 'Property managers and strata', parent: { label: 'Commercial pest control', href: '/services/commercial-pest-control' },
  title: 'Property Manager & Strata Pest Control Melbourne',
  seoTitle: 'Property Manager & Strata Pest Control Melbourne | A1 Termite & Pest Control',
  metaDescription: 'Real estate and body corporate pest control Melbourne — targeted treatments, preventative monitoring, flexible scheduling and site-specific commercial quotations for property managers, real estate and owners corporations.',
  hero: {
    lead: 'Commercial pest management for Melbourne real estate portfolios, rental properties and owners corporation-managed buildings, with site-specific treatment, monitoring, service records and tailored quotations.',
    text: 'One-off treatments, scheduled pest management and clear site-specific quotations.'
  },
  sections: [
    {
      title: 'Professional pest management for real estate portfolios, rental properties and owners corporation-managed buildings',
      blocks: [
        {
          type: 'text',
          text: 'Pest enquiries often involve tenants, owners, property managers and contractors. Clear communication about access, affected areas, treatment responsibility and authorisation helps keep property maintenance organised.'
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
          text: 'Professional pest management for a wide range of property managers, real estate and owners corporations. Each service is tailored to the site layout, pest activity and operational requirements.'
        },
        {
          type: 'cards',
          cards: [
            { title: 'Rental and investment properties', body: ['Individual homes and units with agreed access and scope.'] },
            { title: 'Real estate portfolios', body: ['Multiple addresses with nominated contacts and approvals.'] },
            { title: 'Owners corporations and strata', body: ['Common property, waste rooms and accessible service areas.'] },
            { title: 'End-of-lease enquiries', body: ['Handover treatment based on the applicable requirements and pest concern.'] },
            {
              title: 'Rooming houses and boarding accommodation',
              body: ['Individual rooms and shared kitchens, amenities and common areas with authorised access.']
            },
            {
              title: 'Apartment complexes and body corporates',
              body: ['Common property, waste rooms, service areas and coordinated building access.']
            },
            {
              title: 'Supported accommodation',
              body: ['Shared residential environments with site-specific occupant, support and access requirements.']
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
            { title: 'Common waste and service rooms', body: ['Shared storage and bins may support activity across occupancies.'] },
            { title: 'Building penetrations', body: ['Pests may move between tenancies or through service gaps.'] },
            { title: 'Vacancies and handovers', body: ['Changes in occupancy may reveal pest activity requiring assessment.'] },
            { title: 'Recurring complaints', body: ['Repeated sightings may require assessment beyond the affected unit.'] },
            {
              title: 'Shared accommodation pest risks',
              body: ['Shared kitchens, frequent occupancy changes and common storage may contribute to recurring pest activity.']
            },
            {
              title: 'Property handover and condition changes',
              body: ['Inspect actual pest concerns and agree appropriate treatment rather than assuming a standard handover scope.']
            }
          ],
          columns: 3
        }
      ]
    },
    {
      title: 'Commercial pest control services for rental properties and strata-managed buildings',
      blocks: [
        {
          type: 'text',
          text: 'Explore our full range of pest management services. We recommend the treatments relevant to your premises, pest activity and operational requirements rather than treating every pest as part of a standard visit.'
        },
        {
          type: 'group', label: 'Everyday pest management', title: 'General commercial pest control',
          text: 'Target common pest activity around individual tenancies, common areas, shared kitchens and service rooms.',
          links: [
            {
              label: 'General pest control', href: '/services/general-pest-control',
              text: 'Site-specific treatments for selected common pests, with scope agreed for your premises.'
            },
            {
              label: 'Ant control', href: '/services/ant-control',
              text: 'Investigate trails, nesting activity, moisture and food sources around individual tenancies, common areas, shared kitchens and service rooms.'
            },
            {
              label: 'Cockroach control', href: '/services/cockroach-control',
              text: 'Assess species, including German cockroaches where present, and harbourages around rental kitchens, shared amenities and service areas.'
            },
            {
              label: 'Spider control', href: '/services/spider-control',
              text: 'Assess activity around common entrances, garages and sheltered external areas and select suitable treatment.'
            },
            {
              label: 'Silverfish control', href: '/services/silverfish-control',
              text: 'Investigate activity in cupboards, stored belongings and damp common areas.'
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
              text: 'Assess shared waste rooms, building penetrations and accessible roof spaces; plan appropriate secured control, monitoring and entry-point advice.'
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
          text: 'Available where relevant to the premises. Treatment planning accounts for authorised property access, tenant preparation and agreed work orders.',
          links: [
            {
              label: 'Bed bug treatment', href: '/services/bed-bug-control',
              text: 'Investigate suspected activity in affected rooms, rental furnishings and handover areas; agree preparation, access and follow-up.'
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
          text: 'Assess reported activity around common property, gardens and building exteriors. Confirm legal requirements, access and specialist suitability before booking.',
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
              body: ['Review pest sightings, site layout and affected areas, including common waste and service rooms and building penetrations.']
            },
            { title: 'Agree the scope', body: ['Confirm treatment methods, access, preparation, service frequency and the quotation before work.'] },
            {
              title: 'Carry out agreed service',
              body: ['Coordinate timing and restrictions with the responsible site contact, taking account of tenant access.']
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
            { title: 'Tenant access', body: ['Coordinate with the authorised contact and agree access arrangements.'] },
            { title: 'Unit and common-area scopes', body: ['Clarify treatment responsibility and additional approvals.'] },
            { title: 'Portfolio servicing', body: ['Discuss individual quotations and coordinated appointments.'] },
            { title: 'Records and approvals', body: ['Confirm reporting, invoicing contact and approval process for additional work.'] },
            {
              title: 'Work orders and tenant appointments',
              body: ['Accept authorised work orders, confirm the service scope and coordinate agreed tenant access with the nominated contact.']
            },
            {
              title: 'Approval before additional work',
              body: ['Communicate findings and obtain appropriate authorisation for work outside the agreed quotation.']
            }
          ],
          columns: 3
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
      title: 'Why choose A1 for property managers?',
      blocks: [
        {
          type: 'text',
          text: 'Professional commercial pest management tailored to property managers, real estate and owners corporations. The precise service inclusions, frequency and documentation are confirmed in your quotation.'
        },
        {
          type: 'cards',
          cards: [
            { title: 'Property-specific assessment', body: ['Identify affected units, common areas and access requirements.'] },
            { title: 'Targeted treatment', body: ['Agree an appropriate scope for each property.'] },
            { title: 'Tenant appointment coordination', body: ['Arrange access through authorised contacts.'] },
            { title: 'Property-specific service reports', body: ['Provide agreed records and invoicing references.'] },
            { title: 'Clear work order approvals', body: ['Confirm scope and obtain approval for additional work.'] },
            { title: 'Recurring portfolio servicing', body: ['Coordinate visits, individual scopes and records across properties.'] }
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
          text: 'Pricing for real estate portfolios, rental properties and owners corporation-managed buildings depends on the site and agreed service scope. Key quotation factors include:'
        },
        {
          type: 'list',
          items: ['Property details, affected areas and access', 'Pest activity, treatment scope and approvals', 'Number of sites, records and scheduling']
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
      title: 'Property Manager & Strata Pest Control FAQs',
      blocks: [
        { type: 'text', text: 'Practical answers for your premises and service requirements.' },
        {
          type: 'faqs',
          items: [
            {
              question: 'Can you coordinate tenant access?',
              answer: ['Discuss authorised contacts and agreed access arrangements before attending.']
            },
            {
              question: 'Who pays for rental pest control?',
              answer: ['Responsibility depends on circumstances and applicable requirements; the property manager should clarify authorisation.']
            },
            {
              question: 'Can you service strata common areas?',
              answer: ['Confirm authorised scope, access and building requirements before booking.']
            },
            {
              question: 'Do you provide end-of-lease treatment?',
              answer: ['Discuss applicable lease requirements and actual pest concerns before agreeing treatment.']
            },
            { question: 'Can you service our portfolio?', answer: ['Multi-property enquiries are welcome with individual scopes and approvals.'] },
            {
              question: 'Will extra work be quoted first?',
              answer: ['Additional work outside the agreed scope should be discussed and quoted before proceeding.']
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
            { label: 'Hotel & Accommodation Pest Control', href: '/services/commercial-hotel-pest-control' },
            { label: 'Food Manufacturing Pest Management', href: '/services/commercial-food-manufacturing-pest-control' }
          ]
        }
      ]
    }
  ],
  quote: {
    title: 'Protect your business with a tailored pest management plan',
    text: ['Tell us about your premises, pest activity, operating hours and any access or reporting requirements. Request a site-specific quote for real estate portfolios, rental properties and owners corporation-managed buildings.'],
    formTitle: 'Request a free quote', formText: 'Tell us about your business, affected areas and pest concerns.',
    formPrivacy: 'Read our [privacy information](/content/privacy-policy).', service: 'Commercial Pest Control'
  }
};
