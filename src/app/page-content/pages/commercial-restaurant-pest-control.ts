import { PageContent } from '../page-content.model';

export const page: PageContent = {
  label: 'Restaurants and cafes', parent: { label: 'Commercial pest control', href: '/services/commercial-pest-control' },
  title: 'Restaurant & Cafe Pest Control Melbourne', seoTitle: 'Restaurant & Cafe Pest Control Melbourne | A1 Termite & Pest Control',
  metaDescription: 'Commercial kitchen pest control Melbourne — targeted treatments, preventative monitoring, flexible scheduling and site-specific commercial quotations for restaurants, cafes and food service businesses.',
  hero: {
    lead: 'Commercial pest management for Melbourne restaurants, cafes and commercial kitchens, with site-specific treatment, monitoring, service records and tailored quotations.',
    text: 'One-off treatments, scheduled pest management and clear site-specific quotations.'
  },
  sections: [
    {
      title: 'Professional pest management for restaurants, cafes and commercial kitchens',
      blocks: [
        {
          type: 'text',
          text: 'Warm equipment, food waste, moisture and frequent deliveries can attract pests. A treatment programme should account for hygiene procedures, trading hours and the layout of the kitchen.'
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
          text: 'Professional pest management for a wide range of restaurants, cafes and food service businesses. Each service is tailored to the site layout, pest activity and operational requirements.'
        },
        {
          type: 'cards',
          cards: [
            { title: 'Restaurants and bistros', body: ['Dining areas, kitchens, dry stores and back-of-house spaces.'] },
            { title: 'Cafes and bakeries', body: ['Coffee stations, ingredient storage, food preparation and waste.'] },
            { title: 'Takeaway and quick-service venues', body: ['High-turnover preparation areas, delivery access and shared walls.'] },
            { title: 'Commercial kitchens and catering', body: ['Production zones, equipment, storage and dispatch.'] },
            { title: 'Pubs and bars', body: ['Bar counters, cellar storage, drink preparation, drains and waste areas.'] },
            { title: 'Fast-food and franchise restaurants', body: ['High-volume kitchens, delivery entrances and coordinated outlet servicing.'] },
            {
              title: 'Commercial bakeries and catering companies',
              body: ['Ingredient storage, production equipment, preparation areas and dispatch.']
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
              title: 'Kitchen equipment and drains',
              body: ['Warm sheltered areas and moisture may support cockroach activity; assess accessible voids and harbourages.']
            },
            { title: 'Stock and deliveries', body: ['Review incoming packaging, storage and stock rotation for signs of pest introduction.'] },
            { title: 'Waste and entry points', body: ['Bins, gaps at service entrances and food waste may increase pest pressure.'] },
            { title: 'Shared tenancies', body: ['Coordinate access where pests may move through adjoining businesses or service voids.'] },
            {
              title: 'German cockroach infestations',
              body: ['German cockroaches can establish populations in warm equipment and concealed kitchen spaces. Targeted assessment helps identify harbourages and determine treatment and follow-up needs.']
            },
            {
              title: 'Food contamination risks',
              body: ['Pest activity around food or food-contact surfaces requires prompt attention and coordination with the venue\'s food safety procedures.']
            }
          ]
        }
      ]
    },
    {
      title: 'Commercial pest control services for restaurants and cafes',
      blocks: [
        {
          type: 'text',
          text: 'Explore our full range of pest management services. We recommend the treatments relevant to your premises, pest activity and operational requirements rather than treating every pest as part of a standard visit.'
        },
        {
          type: 'group', label: 'Everyday pest management', title: 'General commercial pest control',
          text: 'Target common pest activity around kitchens, dining areas, food storage and service entrances.',
          links: [
            {
              label: 'General pest control', href: '/services/general-pest-control',
              text: 'Site-specific treatments for selected common pests, with scope agreed for your premises.'
            },
            {
              label: 'Ant control', href: '/services/ant-control',
              text: 'Investigate trails, nesting activity, moisture and food sources around kitchens, dining areas, food storage and service entrances.'
            },
            {
              label: 'Cockroach control', href: '/services/cockroach-control',
              text: 'Assess species, including German cockroaches where present, and harbourages around commercial kitchen equipment, drains and food storage.'
            },
            {
              label: 'Spider control', href: '/services/spider-control',
              text: 'Assess activity around dining areas, service entrances and external waste zones and select suitable treatment.'
            },
            {
              label: 'Silverfish control', href: '/services/silverfish-control',
              text: 'Investigate activity in dry stores, packaging and accessible service voids.'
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
              text: 'Assess kitchen, storage and external access points; plan appropriate secured control, monitoring and entry-point advice.'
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
          text: 'Available where relevant to the premises. Treatment planning accounts for commercial kitchens and food-contact restrictions.',
          links: [
            {
              label: 'Bed bug treatment', href: '/services/bed-bug-control',
              text: 'Investigate suspected activity in staff areas and upholstered seating; agree preparation, access and follow-up.'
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
          text: 'Assess reported activity around customer entrances, outdoor dining and service yards. Confirm legal requirements, access and specialist suitability before booking.',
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
              body: ['Review pest sightings, site layout and affected areas, including kitchen equipment and drains and stock and deliveries.']
            },
            { title: 'Agree the scope', body: ['Confirm treatment methods, access, preparation, service frequency and the quotation before work.'] },
            {
              title: 'Carry out agreed service',
              body: ['Coordinate timing and restrictions with the responsible site contact, taking account of food handling precautions.']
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
            {
              title: 'Food handling precautions',
              body: ['Identify exposed food, utensils and food-contact surfaces. Follow site procedures and treatment-specific preparation, cleaning and re-entry instructions.']
            },
            { title: 'Trading hours', body: ['Discuss before-opening or after-closing appointments, subject to availability.'] },
            {
              title: 'Monitoring and records',
              body: ['Confirm monitoring points, service reports and food safety documentation required before accepting a quote.']
            },
            { title: 'Preventative action', body: ['Discuss sanitation, storage, bin management and entry-point maintenance with staff.'] },
            {
              title: 'Commercial kitchen pest prevention',
              body: ['Review pest entry, food storage, sanitation and waste handling alongside treatment.']
            },
            { title: 'Rodent monitoring programmes', body: ['Plan suitable secured monitoring points, inspections and records around the venue.'] }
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
      title: 'Why choose A1 for restaurants and cafes?',
      blocks: [
        {
          type: 'text',
          text: 'Professional commercial pest management tailored to restaurants, cafes and food service businesses. The precise service inclusions, frequency and documentation are confirmed in your quotation.'
        },
        {
          type: 'cards',
          cards: [
            {
              title: 'Kitchen pest assessment',
              body: ['Identify pest activity and potential sources around accessible equipment, storage and service areas.']
            },
            { title: 'Targeted treatment programme', body: ['Site-specific methods and preparation for food handling areas.'] },
            { title: 'Flexible service scheduling', body: ['Plan service around trading hours and agreed access.'] },
            { title: 'Food safety documentation', body: ['Service records and agreed monitoring documentation to support the venue\'s procedures.'] },
            { title: 'Preventative monitoring', body: ['Review findings and recommendations for reducing recurring pest activity.'] },
            { title: 'Multi-venue service options', body: ['Coordinate individual scopes, schedules and records across outlets.'] }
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
          text: 'Pricing for restaurants, cafes and commercial kitchens depends on the site and agreed service scope. Key quotation factors include:'
        },
        {
          type: 'list',
          items: ['Kitchen layout and affected zones', 'Pest type, severity and access restrictions', 'Trading hours, monitoring and documentation']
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
      title: 'Restaurant & Cafe Pest Control FAQs',
      blocks: [
        { type: 'text', text: 'Practical answers for your premises and service requirements.' },
        {
          type: 'faqs',
          items: [
            {
              question: 'Can you treat outside opening hours?',
              answer: ['Discuss opening times, kitchen preparation and staff access; suitable appointments depend on availability.']
            },
            {
              question: 'How do you manage cockroaches in kitchens?',
              answer: ['Identify species and harbourages, then select treatment appropriate to food-area restrictions.']
            },
            {
              question: 'Can you provide food safety audit records?',
              answer: ['Provide required records and audit criteria before booking. We confirm scope; audit outcomes are not guaranteed.']
            },
            {
              question: 'How often should a restaurant arrange pest control?',
              answer: ['Frequency depends on pest pressure, layout, deliveries and monitoring findings.']
            },
            {
              question: 'Do we need to remove food?',
              answer: ['Follow site food safety procedures and the preparation instructions for the proposed treatment.']
            },
            {
              question: 'Can you service several venues?',
              answer: ['Multi-site enquiries are welcome, with individual scopes, access and reporting requirements.']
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
            { label: 'Warehouse & Logistics Pest Control', href: '/services/commercial-warehouse-pest-control' },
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
    text: ['Tell us about your premises, pest activity, operating hours and any access or reporting requirements. Request a site-specific quote for restaurants, cafes and commercial kitchens.'],
    formTitle: 'Request a free quote', formText: 'Tell us about your business, affected areas and pest concerns.',
    formPrivacy: 'Read our [privacy information](/content/privacy-policy).', service: 'Commercial Pest Control'
  }
};
