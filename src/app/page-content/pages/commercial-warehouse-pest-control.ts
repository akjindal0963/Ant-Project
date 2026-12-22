import { PageContent } from '../page-content.model';

export const page: PageContent = {
  label: 'Warehouses and logistics', parent: { label: 'Commercial pest control', href: '/services/commercial-pest-control' },
  title: 'Warehouse & Logistics Pest Control Melbourne',
  seoTitle: 'Warehouse & Logistics Pest Control Melbourne | A1 Termite & Pest Control',
  metaDescription: 'Industrial pest control Melbourne — targeted treatments, preventative monitoring, flexible scheduling and site-specific commercial quotations for warehouses, logistics and industrial facilities.',
  hero: {
    lead: 'Commercial pest management for Melbourne warehouses, logistics depots and distribution centres, with site-specific treatment, monitoring, service records and tailored quotations.',
    text: 'One-off treatments, scheduled pest management and clear site-specific quotations.'
  },
  sections: [
    {
      title: 'Professional pest management for warehouses, logistics depots and distribution centres',
      blocks: [
        {
          type: 'text',
          text: 'Large access points, changing inventory and dense storage can make pest activity difficult to detect. Pest management should fit stock movement, shifts, loading access and the safety requirements of the facility.'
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
          text: 'Professional pest management for a wide range of warehouses, logistics and industrial facilities. Each service is tailored to the site layout, pest activity and operational requirements.'
        },
        {
          type: 'cards',
          cards: [
            { title: 'Distribution centres', body: ['Receiving, dispatch lanes, racking and high-traffic access.'] },
            { title: 'Storage warehouses', body: ['Pallets, bulk stock, shelving and quiet storage zones.'] },
            { title: 'Logistics depots', body: ['Loading bays, roller doors, offices and amenities.'] },
            { title: 'Industrial and trade storage', body: ['Workshop-adjacent storage, yards and external perimeters.'] },
            { title: 'Cold storage facilities', body: ['Temperature-controlled storage, loading interfaces and restricted access zones.'] },
            {
              title: 'Fulfilment centres and freight terminals',
              body: ['High-volume picking, receiving and dispatch areas with frequent vehicle movements.']
            },
            {
              title: 'Wholesale warehouses and manufacturing facilities',
              body: ['Bulk stock, packaging, production-adjacent areas and external storage.']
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
            { title: 'Loading docks and roller doors', body: ['Frequently opened doors and gaps can admit rodents and other pests.'] },
            { title: 'Pallets, stock and racking', body: ['Dense storage may conceal activity and restrict inspection.'] },
            { title: 'External perimeter and waste', body: ['Vegetation, stored materials and waste can provide shelter or food.'] },
            { title: 'Staff amenities', body: ['Break rooms, kitchens and pipe penetrations can support activity.'] },
            {
              title: 'Inventory and asset protection',
              body: ['Rodents and insects may damage packaging or stock. Assess signs in accessible storage areas and discuss measures to limit exposure.']
            },
            {
              title: 'Perimeter pest pressure',
              body: ['Review external shelter, vegetation, door seals and loading interfaces that may contribute to recurring entry.']
            }
          ],
          columns: 3
        }
      ]
    },
    {
      title: 'Commercial pest control services for warehouses and logistics facilities',
      blocks: [
        {
          type: 'text',
          text: 'Explore our full range of pest management services. We recommend the treatments relevant to your premises, pest activity and operational requirements rather than treating every pest as part of a standard visit.'
        },
        {
          type: 'group', label: 'Everyday pest management', title: 'General commercial pest control',
          text: 'Target common pest activity around loading docks, stockrooms, staff amenities and storage areas.',
          links: [
            {
              label: 'General pest control', href: '/services/general-pest-control',
              text: 'Site-specific treatments for selected common pests, with scope agreed for your premises.'
            },
            {
              label: 'Ant control', href: '/services/ant-control',
              text: 'Investigate trails, nesting activity, moisture and food sources around loading docks, stockrooms, staff amenities and storage areas.'
            },
            {
              label: 'Cockroach control', href: '/services/cockroach-control',
              text: 'Assess species, including German cockroaches where present, and harbourages around staff kitchens, drains and warm equipment areas.'
            },
            {
              label: 'Spider control', href: '/services/spider-control',
              text: 'Assess activity around loading bays, racking and sheltered perimeter areas and select suitable treatment.'
            },
            {
              label: 'Silverfish control', href: '/services/silverfish-control',
              text: 'Investigate activity in packaging, records and damp storage areas.'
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
              text: 'Assess stock storage, loading doors and external perimeters; plan appropriate secured control, monitoring and entry-point advice.'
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
          text: 'Available where relevant to the premises. Treatment planning accounts for stock sensitivity and warehouse access requirements.',
          links: [
            {
              label: 'Bed bug treatment', href: '/services/bed-bug-control',
              text: 'Investigate suspected activity in staff amenities and upholstered furniture where affected; agree preparation, access and follow-up.'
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
          text: 'Assess reported activity around loading docks, yards and building exteriors. Confirm legal requirements, access and specialist suitability before booking.',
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
              body: ['Review pest sightings, site layout and affected areas, including loading docks and roller doors and pallets, stock and racking.']
            },
            { title: 'Agree the scope', body: ['Confirm treatment methods, access, preparation, service frequency and the quotation before work.'] },
            {
              title: 'Carry out agreed service',
              body: ['Coordinate timing and restrictions with the responsible site contact, taking account of safe site access.']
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
            { title: 'Safe site access', body: ['Arrange induction, escort, traffic management and safe access to racking.'] },
            { title: 'Stock protection', body: ['Identify sensitive goods, packaging and areas requiring restrictions.'] },
            { title: 'Monitoring records', body: ['Agree device locations, inspection frequency and reporting format.'] },
            { title: 'Multiple depots', body: ['Discuss coordinated schedules with individual site scopes and access instructions.'] },
            {
              title: 'Secured rodent monitoring stations',
              body: ['Select suitable monitoring locations and devices based on site risk and safe access.']
            },
            { title: 'Pest activity tracking', body: ['Review monitoring findings and site observations to guide prevention and follow-up.'] }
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
      title: 'Why choose A1 for warehouses and logistics?',
      blocks: [
        {
          type: 'text',
          text: 'Professional commercial pest management tailored to warehouses, logistics and industrial facilities. The precise service inclusions, frequency and documentation are confirmed in your quotation.'
        },
        {
          type: 'cards',
          cards: [
            { title: 'Warehouse risk assessment', body: ['Review loading access, stock layout and accessible perimeter areas.'] },
            { title: 'Inventory-focused treatment', body: ['Target activity while taking stock sensitivity and site restrictions into account.'] },
            { title: 'Flexible shift scheduling', body: ['Coordinate access with facility operations and traffic-management procedures.'] },
            { title: 'Monitoring and service records', body: ['Agreed device checks, observations and reporting.'] },
            { title: 'Perimeter prevention advice', body: ['Identify practical exclusion, storage and housekeeping improvements.'] },
            { title: 'Multi-depot arrangements', body: ['Coordinate large and multi-site facilities with individual scopes.'] }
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
          text: 'Pricing for warehouses, logistics depots and distribution centres depends on the site and agreed service scope. Key quotation factors include:'
        },
        {
          type: 'list',
          items: [
            'Site footprint, storage layout and loading access',
            'Pest activity, stock sensitivity and monitoring locations',
            'Shift schedules, site safety and reporting'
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
      title: 'Warehouse & Logistics Pest Control FAQs',
      blocks: [
        { type: 'text', text: 'Practical answers for your premises and service requirements.' },
        {
          type: 'faqs',
          items: [
            {
              question: 'Can you work while the warehouse operates?',
              answer: ['Agree access and exclusion arrangements around traffic, products and the proposed treatment.']
            },
            {
              question: 'How do you manage rodents at loading docks?',
              answer: ['Assess signs and access routes, then discuss secured monitoring, treatment and entry-point advice.']
            },
            {
              question: 'Can you inspect high racking?',
              answer: ['Agree accessible areas and any specialist equipment or permits first; inaccessible areas are not automatically included.']
            },
            { question: 'Can you provide scheduled monitoring?', answer: ['Yes, agree locations, frequency and reporting in the quote.'] },
            { question: 'Can you manage several depots?', answer: ['We welcome multi-site enquiries, with individual scopes, contacts and records.'] },
            {
              question: 'What information is needed for a quote?',
              answer: ['Provide site footprint, storage layout, stock type, operating hours and known activity.']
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
            { label: 'Childcare Centre Pest Control', href: '/services/commercial-childcare-pest-control' },
            { label: 'School & Education Facility Pest Control', href: '/services/commercial-school-pest-control' },
            { label: 'Office & Retail Pest Control', href: '/services/commercial-office-retail-pest-control' },
            { label: 'Property Manager & Strata Pest Control', href: '/services/commercial-property-manager-pest-control' },
            { label: 'Hotel & Accommodation Pest Control', href: '/services/commercial-hotel-pest-control' },
            { label: 'Food Manufacturing Pest Management', href: '/services/commercial-food-manufacturing-pest-control' }
          ]
        }
      ]
    }
  ],
  quote: {
    title: 'Protect your business with a tailored pest management plan',
    text: ['Tell us about your premises, pest activity, operating hours and any access or reporting requirements. Request a site-specific quote for warehouses, logistics depots and distribution centres.'],
    formTitle: 'Request a free quote', formText: 'Tell us about your business, affected areas and pest concerns.',
    formPrivacy: 'Read our [privacy information](/content/privacy-policy).', service: 'Commercial Pest Control'
  }
};
