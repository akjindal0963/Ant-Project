import { PageContent } from '../page-content.model';

export const page: PageContent = {
  label: 'Childcare centres', parent: { label: 'Commercial pest control', href: '/services/commercial-pest-control' },
  title: 'Childcare Centre Pest Control Melbourne', seoTitle: 'Childcare Centre Pest Control Melbourne | A1 Termite & Pest Control',
  metaDescription: 'Early learning centre pest control Melbourne — targeted treatments, preventative monitoring, flexible scheduling and site-specific commercial quotations for childcare and early learning facilities.',
  hero: {
    lead: 'Commercial pest management for Melbourne childcare centres, early learning facilities and kindergartens, with site-specific treatment, monitoring, service records and tailored quotations.',
    text: 'One-off treatments, scheduled pest management and clear site-specific quotations.'
  },
  sections: [
    {
      title: 'Professional pest management for childcare centres, early learning facilities and kindergartens',
      blocks: [
        {
          type: 'text',
          text: 'Childcare premises combine play spaces, food preparation, gardens and frequent movement between indoor and outdoor areas. Treatment planning must consider children, staff, sensitive materials, occupancy and centre procedures.'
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
          text: 'Professional pest management for a wide range of childcare and early learning facilities. Each service is tailored to the site layout, pest activity and operational requirements.'
        },
        {
          type: 'cards',
          cards: [
            { title: 'Early learning centres', body: ['Activity rooms, kitchens and outdoor learning areas.'] },
            { title: 'Long day care centres', body: ['Sleep rooms, storage, bathrooms and shared spaces.'] },
            { title: 'Kindergartens and preschools', body: ['Classrooms, entrances, play equipment and gardens.'] },
            { title: 'Multi-centre operators', body: ['Coordinated service enquiries with individual site requirements.'] },
            {
              title: 'Montessori and alternative learning centres',
              body: ['Indoor learning environments, shared resources and outdoor activity spaces.']
            },
            { title: 'Occasional care facilities', body: ['Flexible occupancy patterns, meal areas and shared amenities.'] },
            { title: 'Outside-school-hours care facilities', body: ['Before- and after-school activity spaces, storage and outdoor access.'] }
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
            { title: 'Food and snack areas', body: ['Crumbs, spills, storage and waste can attract ants and cockroaches.'] },
            { title: 'Outdoor play areas', body: ['Sheltered spaces around equipment and garden edges may support spider activity.'] },
            { title: 'Sleep rooms and storage', body: ['Assess accessible areas while respecting restrictions on belongings.'] },
            { title: 'Entrances and services', body: ['Gaps, drains and bins can create routes for pests.'] },
            {
              title: 'Playgrounds and sandpits',
              body: ['Assess reported activity around play equipment, sandpits, sheltered edges and nearby vegetation, with treatment-specific access precautions.']
            },
            {
              title: 'Spiders and wasps',
              body: ['Identify activity and assess suitable management around areas used by children; keep occupants away from suspected active nests.']
            }
          ],
          columns: 3
        }
      ]
    },
    {
      title: 'Commercial pest control services for childcare centres',
      blocks: [
        {
          type: 'text',
          text: 'Explore our full range of pest management services. We recommend the treatments relevant to your premises, pest activity and operational requirements rather than treating every pest as part of a standard visit.'
        },
        {
          type: 'group', label: 'Everyday pest management', title: 'General commercial pest control',
          text: 'Target common pest activity around playrooms, kitchens, sleep rooms and outdoor learning spaces.',
          links: [
            {
              label: 'General pest control', href: '/services/general-pest-control',
              text: 'Site-specific treatments for selected common pests, with scope agreed for your premises.'
            },
            {
              label: 'Ant control', href: '/services/ant-control',
              text: 'Investigate trails, nesting activity, moisture and food sources around playrooms, kitchens, sleep rooms and outdoor learning spaces.'
            },
            {
              label: 'Cockroach control', href: '/services/cockroach-control',
              text: 'Assess species, including German cockroaches where present, and harbourages around kitchens, food storage and accessible service areas.'
            },
            {
              label: 'Spider control', href: '/services/spider-control',
              text: 'Assess activity around play equipment, garden edges and sheltered entrances and select suitable treatment.'
            },
            {
              label: 'Silverfish control', href: '/services/silverfish-control',
              text: 'Investigate activity in storage, cupboards and damp service areas.'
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
              text: 'Assess secured monitoring locations and accessible entry points; plan appropriate secured control, monitoring and entry-point advice.'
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
          text: 'Available where relevant to the premises. Treatment planning accounts for child occupancy, sensitive areas and re-entry requirements.',
          links: [
            {
              label: 'Bed bug treatment', href: '/services/bed-bug-control',
              text: 'Investigate suspected activity in sleep rooms, soft furnishings and stored materials where relevant; agree preparation, access and follow-up.'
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
          text: 'Assess reported activity around playgrounds, sandpits, gardens and outdoor access. Confirm legal requirements, access and specialist suitability before booking.',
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
              body: ['Review pest sightings, site layout and affected areas, including food and snack areas and outdoor play areas.']
            },
            { title: 'Agree the scope', body: ['Confirm treatment methods, access, preparation, service frequency and the quotation before work.'] },
            {
              title: 'Carry out agreed service',
              body: ['Coordinate timing and restrictions with the responsible site contact, taking account of children and sensitive areas.']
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
            { title: 'Children and sensitive areas', body: ['Identify occupancy, toys, food, sleep spaces and sensitive occupants before work.'] },
            {
              title: 'Service timing',
              body: ['Discuss closed hours or other suitable access arrangements; suitability depends on the proposed treatment.']
            },
            { title: 'Contractor records', body: ['Confirm induction, credential, service record and product information requirements.'] },
            { title: 'Prevention', body: ['Discuss cleaning, storage, entry-point maintenance and appropriate monitoring.'] },
            {
              title: 'Weekend and after-hours servicing',
              body: ['Coordinate suitable appointment windows and re-entry instructions with centre management.']
            },
            {
              title: 'Centre management records',
              body: ['Provide agreed service records and product information, with contractor requirements confirmed before booking.']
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
      title: 'Why choose A1 for childcare centres?',
      blocks: [
        {
          type: 'text',
          text: 'Professional commercial pest management tailored to childcare and early learning facilities. The precise service inclusions, frequency and documentation are confirmed in your quotation.'
        },
        {
          type: 'cards',
          cards: [
            { title: 'Centre-specific assessment', body: ['Review play areas, kitchens, sleep rooms and accessible outdoor spaces.'] },
            { title: 'Targeted treatment', body: ['Select appropriate methods with occupancy and sensitive areas in mind.'] },
            { title: 'Flexible appointment options', body: ['Arrange suitable closed-hour or weekend access where available.'] },
            { title: 'Service documentation', body: ['Agree centre records and relevant treatment information.'] },
            { title: 'Preventative recommendations', body: ['Support practical cleaning, storage, maintenance and monitoring.'] },
            { title: 'Multi-centre arrangements', body: ['Coordinate individual centre requirements, access and schedules.'] }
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
          text: 'Pricing for childcare centres, early learning facilities and kindergartens depends on the site and agreed service scope. Key quotation factors include:'
        },
        {
          type: 'list',
          items: [
            'Centre layout and affected indoor or outdoor areas',
            'Occupancy and treatment-specific precautions',
            'Service timing, documentation and monitoring'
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
      title: 'Childcare Centre Pest Control FAQs',
      blocks: [
        { type: 'text', text: 'Practical answers for your premises and service requirements.' },
        {
          type: 'faqs',
          items: [
            {
              question: 'Can you attend when children are not present?',
              answer: ['Discuss closed hours, access and treatment-specific re-entry requirements.']
            },
            {
              question: 'Are treatments safe for children?',
              answer: ['No treatment is universally safe. Appropriate methods and product-specific precautions must be assessed and agreed.']
            },
            { question: 'Can you treat outdoor play areas?', answer: ['Assess pest, site and product suitability, then agree access restrictions.'] },
            {
              question: 'What records can you provide?',
              answer: ['Tell us the required contractor, service and product information so suitability can be confirmed.']
            },
            { question: 'Can you service multiple centres?', answer: ['Yes, discuss frequency, scope, contacts and reporting for each centre.'] },
            {
              question: 'How should we prepare toys and food areas?',
              answer: ['Follow the specific preparation instructions and the centre procedures before the appointment.']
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
    text: ['Tell us about your premises, pest activity, operating hours and any access or reporting requirements. Request a site-specific quote for childcare centres, early learning facilities and kindergartens.'],
    formTitle: 'Request a free quote', formText: 'Tell us about your business, affected areas and pest concerns.',
    formPrivacy: 'Read our [privacy information](/content/privacy-policy).', service: 'Commercial Pest Control'
  }
};
