import { PageContent } from '../page-content.model';

export const page: PageContent = {
  label: 'Hotels and accommodation', parent: { label: 'Commercial pest control', href: '/services/commercial-pest-control' },
  title: 'Hotel & Accommodation Pest Control Melbourne',
  seoTitle: 'Hotel & Accommodation Pest Control Melbourne | A1 Termite & Pest Control',
  metaDescription: 'Hotel bed bug treatment Melbourne — targeted treatments, preventative monitoring, flexible scheduling and site-specific commercial quotations for hotels and accommodation providers.',
  hero: {
    lead: 'Commercial pest management for Melbourne hotels, motels, serviced apartments and accommodation facilities, with site-specific treatment, monitoring, service records and tailored quotations.',
    text: 'One-off treatments, scheduled pest management and clear site-specific quotations.'
  },
  sections: [
    {
      title: 'Professional pest management for hotels, motels, serviced apartments and accommodation facilities',
      blocks: [
        {
          type: 'text',
          text: 'Guest turnover, luggage, food service and shared facilities create different pest risks. Prompt assessment and coordinated room access help accommodation managers respond to reports while limiting the spread of suspected activity.'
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
          text: 'Professional pest management for a wide range of hotels and accommodation providers. Each service is tailored to the site layout, pest activity and operational requirements.'
        },
        {
          type: 'cards',
          cards: [
            { title: 'Hotels and motels', body: ['Guest rooms, corridors, reception and laundries.'] },
            { title: 'Serviced apartments', body: ['Individual apartments and shared facilities.'] },
            { title: 'Hostels and shared accommodation', body: ['Shared sleeping spaces, kitchens and storage.'] },
            { title: 'Multi-property operators', body: ['Property-specific scopes and room access coordination.'] },
            { title: 'Resorts and holiday rentals', body: ['Guest rooms, shared amenities, housekeeping and turnover arrangements.'] },
            { title: 'Student accommodation and boarding houses', body: ['Shared sleeping areas, kitchens, storage and common facilities.'] },
            { title: 'Caravan parks', body: ['Cabins, amenities, reception and shared indoor or outdoor areas.'] }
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
            { title: 'Guest rooms and luggage', body: ['Bed bugs may travel with belongings; suspected activity warrants identification.'] },
            { title: 'Linen and housekeeping', body: ['Moving potentially affected items can spread pests if handled inappropriately.'] },
            { title: 'Food service and waste', body: ['Kitchens, deliveries and bins may attract insects and rodents.'] },
            { title: 'Shared services', body: ['Building voids, doors and storage may contribute to recurring activity.'] },
            {
              title: 'Bed bug identification',
              body: ['Reported bites alone do not confirm bed bugs. Assess physical evidence and affected rooms before recommending treatment.']
            },
            {
              title: 'Room downtime and guest turnover',
              body: ['Coordinate access, preparation and follow-up around room availability; treatment-specific restrictions determine when rooms can be used again.']
            }
          ],
          columns: 3
        }
      ]
    },
    {
      title: 'Commercial pest control services for hotels and accommodation facilities',
      blocks: [
        {
          type: 'text',
          text: 'Explore our full range of pest management services. We recommend the treatments relevant to your premises, pest activity and operational requirements rather than treating every pest as part of a standard visit.'
        },
        {
          type: 'group', label: 'Everyday pest management', title: 'General commercial pest control',
          text: 'Target common pest activity around guest rooms, kitchens, reception and shared amenities.',
          links: [
            {
              label: 'General pest control', href: '/services/general-pest-control',
              text: 'Site-specific treatments for selected common pests, with scope agreed for your premises.'
            },
            {
              label: 'Ant control', href: '/services/ant-control',
              text: 'Investigate trails, nesting activity, moisture and food sources around guest rooms, kitchens, reception and shared amenities.'
            },
            {
              label: 'Cockroach control', href: '/services/cockroach-control',
              text: 'Assess species, including German cockroaches where present, and harbourages around food service areas, housekeeping storage and drains.'
            },
            {
              label: 'Spider control', href: '/services/spider-control',
              text: 'Assess activity around guest entrances, service areas and sheltered outdoor spaces and select suitable treatment.'
            },
            {
              label: 'Silverfish control', href: '/services/silverfish-control',
              text: 'Investigate activity in linen storage, records and damp service areas.'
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
              text: 'Assess kitchens, waste areas and accessible building entry points; plan appropriate secured control, monitoring and entry-point advice.'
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
          text: 'Available where relevant to the premises. Treatment planning accounts for room occupancy, housekeeping and treatment-specific re-entry.',
          links: [
            {
              label: 'Bed bug treatment', href: '/services/bed-bug-control',
              text: 'Investigate suspected activity in guest rooms, upholstered furnishings, linen and textiles; agree preparation, access and follow-up.'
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
          text: 'Assess reported activity around guest entrances, gardens and external facilities. Confirm legal requirements, access and specialist suitability before booking.',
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
              body: ['Review pest sightings, site layout and affected areas, including guest rooms and luggage and linen and housekeeping.']
            },
            { title: 'Agree the scope', body: ['Confirm treatment methods, access, preparation, service frequency and the quotation before work.'] },
            {
              title: 'Carry out agreed service',
              body: ['Coordinate timing and restrictions with the responsible site contact, taking account of guest room coordination.']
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
            { title: 'Guest room coordination', body: ['Agree room access, status, preparation and re-entry instructions.'] },
            {
              title: 'Housekeeping procedures',
              body: ['Discuss potentially affected linen and avoid moving suspected infested items without guidance.']
            },
            { title: 'Service records', body: ['Confirm reporting contacts and internal documentation requirements.'] },
            { title: 'Preventative servicing', body: ['Discuss monitoring of common areas, food service and recurring concerns.'] },
            { title: 'Discreet treatment arrangements', body: ['Agree appropriate guest-room access and service timing with management.'] },
            {
              title: 'Housekeeping coordination',
              body: ['Discuss affected rooms, linen handling, preparation and prevention with the responsible team.']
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
      title: 'Why choose A1 for hotels and accommodation?',
      blocks: [
        {
          type: 'text',
          text: 'Professional commercial pest management tailored to hotels and accommodation providers. The precise service inclusions, frequency and documentation are confirmed in your quotation.'
        },
        {
          type: 'cards',
          cards: [
            { title: 'Guest room assessment', body: ['Review evidence, affected rooms and relevant common areas.'] },
            { title: 'Targeted bed bug and pest treatment', body: ['Select appropriate methods and agree preparation and follow-up.'] },
            { title: 'Flexible room scheduling', body: ['Coordinate access and re-entry requirements to reduce avoidable downtime.'] },
            { title: 'Service documentation', body: ['Provide agreed records to nominated management contacts.'] },
            { title: 'Preventative monitoring', body: ['Review recurring activity and practical housekeeping measures.'] },
            { title: 'Multi-property servicing', body: ['Coordinate individual hotel and accommodation scopes.'] }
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
          text: 'Pricing for hotels, motels, serviced apartments and accommodation facilities depends on the site and agreed service scope. Key quotation factors include:'
        },
        {
          type: 'list',
          items: ['Affected rooms and accessible common areas', 'Pest identification, preparation and follow-up', 'Occupancy, monitoring and reporting']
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
      title: 'Hotel & Accommodation Pest Control FAQs',
      blocks: [
        { type: 'text', text: 'Practical answers for your premises and service requirements.' },
        {
          type: 'faqs',
          items: [
            {
              question: 'What should we do if bed bugs are reported?',
              answer: ['Record the concern, manage room access and avoid moving potentially affected items without guidance.']
            },
            {
              question: 'Will one bed bug treatment be enough?',
              answer: ['The number of visits depends on confirmed activity, preparation and treatment requirements.']
            },
            { question: 'Can you treat rooms between bookings?', answer: ['Agree room availability and required preparation and re-entry time.'] },
            {
              question: 'Do you offer ongoing hotel servicing?',
              answer: ['Yes, scheduled enquiries are welcome; agree scope, monitoring and records.']
            },
            { question: 'Can you treat kitchens and common areas?', answer: ['Discuss food handling, occupancy and suitable treatment options.'] },
            { question: 'Can you coordinate several hotels?', answer: ['Provide property addresses, contacts and operational requirements.'] },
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
            { label: 'Food Manufacturing Pest Management', href: '/services/commercial-food-manufacturing-pest-control' }
          ]
        }
      ]
    }
  ],
  quote: {
    title: 'Protect your business with a tailored pest management plan',
    text: ['Tell us about your premises, pest activity, operating hours and any access or reporting requirements. Request a site-specific quote for hotels, motels, serviced apartments and accommodation facilities.'],
    formTitle: 'Request a free quote', formText: 'Tell us about your business, affected areas and pest concerns.',
    formPrivacy: 'Read our [privacy information](/content/privacy-policy).', service: 'Commercial Pest Control'
  }
};
