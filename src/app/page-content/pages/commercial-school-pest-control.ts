import { PageContent } from '../page-content.model';

export const page: PageContent = {
  label: 'Schools and education', parent: { label: 'Commercial pest control', href: '/services/commercial-pest-control' },
  title: 'School & Education Facility Pest Control Melbourne',
  seoTitle: 'School & Education Facility Pest Control Melbourne | A1 Termite & Pest Control',
  metaDescription: 'School holiday pest control Melbourne — targeted treatments, preventative monitoring, flexible scheduling and site-specific commercial quotations for schools and education facilities.',
  hero: {
    lead: 'Commercial pest management for Melbourne schools, colleges and education facilities, with site-specific treatment, monitoring, service records and tailored quotations.',
    text: 'One-off treatments, scheduled pest management and clear site-specific quotations.'
  },
  sections: [
    {
      title: 'Professional pest management for schools, colleges and education facilities',
      blocks: [
        {
          type: 'text',
          text: 'Education sites can include several buildings, canteens, sports grounds and storage. A planned approach helps facilities staff address isolated or recurring activity while accounting for students, staff, site procedures and maintenance windows.'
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
          text: 'Professional pest management for a wide range of schools and education facilities. Each service is tailored to the site layout, pest activity and operational requirements.'
        },
        {
          type: 'cards',
          cards: [
            { title: 'Primary and secondary schools', body: ['Classrooms, canteens, amenities and outdoor areas.'] },
            { title: 'Colleges and training facilities', body: ['Teaching rooms, offices, kitchens and storage.'] },
            { title: 'Multi-building campuses', body: ['Separate building scopes and coordinated access.'] },
            { title: 'Facilities and administration teams', body: ['Service enquiries around term dates and maintenance windows.'] },
            { title: 'Universities and TAFEs', body: ['Teaching buildings, libraries, amenities, workshops and campus common areas.'] },
            { title: 'Private colleges and training institutes', body: ['Classrooms, offices, training rooms and storage.'] },
            { title: 'Boarding schools and residential campuses', body: ['Accommodation, kitchens, shared facilities and multi-building access.'] }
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
            { title: 'Canteens and waste', body: ['Food storage, deliveries and waste may attract ants, cockroaches and rodents.'] },
            { title: 'Classrooms and storage', body: ['Quiet cupboards, books and service penetrations may conceal activity.'] },
            { title: 'Grounds and outdoor structures', body: ['Activity may occur around sheds, gardens and entrances.'] },
            { title: 'Building access points', body: ['Doors, vents, damaged seals and service gaps can permit entry.'] },
            {
              title: 'Sports facilities and playgrounds',
              body: ['Inspect reported activity around accessible pavilions, sheds, sports equipment storage and outdoor structures.']
            },
            {
              title: 'Multi-building pest movement',
              body: ['Review shared corridors, service penetrations and storage areas that may link recurring activity.']
            }
          ],
          columns: 3
        }
      ]
    },
    {
      title: 'Commercial pest control services for schools and education facilities',
      blocks: [
        {
          type: 'text',
          text: 'Explore our full range of pest management services. We recommend the treatments relevant to your premises, pest activity and operational requirements rather than treating every pest as part of a standard visit.'
        },
        {
          type: 'group', label: 'Everyday pest management', title: 'General commercial pest control',
          text: 'Target common pest activity around classrooms, canteens, storage and campus grounds.',
          links: [
            {
              label: 'General pest control', href: '/services/general-pest-control',
              text: 'Site-specific treatments for selected common pests, with scope agreed for your premises.'
            },
            {
              label: 'Ant control', href: '/services/ant-control',
              text: 'Investigate trails, nesting activity, moisture and food sources around classrooms, canteens, storage and campus grounds.'
            },
            {
              label: 'Cockroach control', href: '/services/cockroach-control',
              text: 'Assess species, including German cockroaches where present, and harbourages around canteens, staff kitchens and service areas.'
            },
            {
              label: 'Spider control', href: '/services/spider-control',
              text: 'Assess activity around playgrounds, sports facilities and sheltered structures and select suitable treatment.'
            },
            {
              label: 'Silverfish control', href: '/services/silverfish-control',
              text: 'Investigate activity in libraries, records and storage areas.'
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
              text: 'Assess canteens, storage rooms and building access points; plan appropriate secured control, monitoring and entry-point advice.'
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
          text: 'Available where relevant to the premises. Treatment planning accounts for student occupancy, school schedules and contractor requirements.',
          links: [
            {
              label: 'Bed bug treatment', href: '/services/bed-bug-control',
              text: 'Investigate suspected activity in boarding rooms, upholstered furnishings and stored textiles where relevant; agree preparation, access and follow-up.'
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
          text: 'Assess reported activity around grounds, playgrounds and building entrances. Confirm legal requirements, access and specialist suitability before booking.',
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
              body: ['Review pest sightings, site layout and affected areas, including canteens and waste and classrooms and storage.']
            },
            { title: 'Agree the scope', body: ['Confirm treatment methods, access, preparation, service frequency and the quotation before work.'] },
            {
              title: 'Carry out agreed service',
              body: ['Coordinate timing and restrictions with the responsible site contact, taking account of term dates and holidays.']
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
            { title: 'Term dates and holidays', body: ['Discuss suitable holiday or after-hours appointments, subject to availability.'] },
            { title: 'Contractor requirements', body: ['Confirm induction, access, supervision and required credentials before booking.'] },
            { title: 'Student and staff precautions', body: ['Agree occupancy restrictions, preparation and re-entry instructions.'] },
            { title: 'Campus planning', body: ['Agree individual building scopes or coordinated site servicing.'] },
            { title: 'School holiday programmes', body: ['Plan suitable service windows around term breaks, events and campus maintenance.'] },
            {
              title: 'Annual pest management arrangements',
              body: ['Agree a risk-based service schedule across relevant buildings, with records and review.']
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
      title: 'Why choose A1 for schools and education?',
      blocks: [
        {
          type: 'text',
          text: 'Professional commercial pest management tailored to schools and education facilities. The precise service inclusions, frequency and documentation are confirmed in your quotation.'
        },
        {
          type: 'cards',
          cards: [
            { title: 'Campus pest assessment', body: ['Review affected buildings, canteens, classrooms and grounds.'] },
            { title: 'Targeted treatment scope', body: ['Agree appropriate treatment, precautions and site access.'] },
            { title: 'Holiday and after-hours options', body: ['Coordinate suitable windows with facilities staff.'] },
            { title: 'Contractor and service records', body: ['Confirm induction, credential and reporting requirements.'] },
            { title: 'Preventative monitoring', body: ['Review activity and practical campus maintenance recommendations.'] },
            { title: 'Multi-building service programmes', body: ['Coordinate individual scopes and ongoing servicing.'] }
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
          text: 'Pricing for schools, colleges and education facilities depends on the site and agreed service scope. Key quotation factors include:'
        },
        {
          type: 'list',
          items: ['Number of buildings and campus layout', 'Occupancy, access and service windows', 'Monitoring frequency and contractor documentation']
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
      title: 'School & Education Facility Pest Control FAQs',
      blocks: [
        { type: 'text', text: 'Practical answers for your premises and service requirements.' },
        {
          type: 'faqs',
          items: [
            {
              question: 'Can you attend during school holidays?',
              answer: ['Holiday appointments can be discussed subject to availability and access.']
            },
            { question: 'Can you inspect an entire campus?', answer: ['Agree buildings, accessible areas and exclusions before work.'] },
            {
              question: 'What about treatments near students?',
              answer: ['Assess occupancy and sensitive areas and follow product-specific access and re-entry instructions.']
            },
            { question: 'Do you offer regular monitoring?', answer: ['Scheduled enquiries are welcome; agree frequency, locations and records.'] },
            {
              question: 'Can you meet our contractor requirements?',
              answer: ['Provide induction, credential and permit requirements for review before booking.']
            },
            {
              question: 'What if there is a wasp nest near a playground?',
              answer: ['Keep people clear of the suspected nest and seek appropriate assessment.']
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
    text: ['Tell us about your premises, pest activity, operating hours and any access or reporting requirements. Request a site-specific quote for schools, colleges and education facilities.'],
    formTitle: 'Request a free quote', formText: 'Tell us about your business, affected areas and pest concerns.',
    formPrivacy: 'Read our [privacy information](/content/privacy-policy).', service: 'Commercial Pest Control'
  }
};
