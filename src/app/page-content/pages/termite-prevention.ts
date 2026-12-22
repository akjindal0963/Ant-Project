import { PageContent } from '../page-content.model';

export const page: PageContent = {
  pageNumber: 22, label: 'Termite Prevention', title: 'Termite Prevention in Melbourne',
  seoTitle: 'Termite Prevention Melbourne | A1 Termite & Pest Control',
  metaDescription: 'Termite prevention in Melbourne. Existing system reviews, property risk assessment and termite management options subject to confirmed scope.',
  hero: {
    lead: 'Reduce termite risk with a maintained protection plan',
    text: 'Whether you are reviewing an older system or planning changes around your home, we assess property conditions and discuss management options that suit the construction and inspection requirements.',
    price: { label: 'Specialist service', value: 'Personalised quote', note: 'Pricing depends on the assessment, property and agreed treatment scope.' },
    points: ['Melbourne property enquiries', 'Clear personalised quotes'],
    note: 'Specialist timber-pest work and reporting depend on the technician’s relevant Victorian authorisations and the agreed service scope.',
    call: 'Call now · 0406 161 308'
  },
  sections: [
    {
      title: 'Why choose A1 for termite prevention?',
      blocks: [
        {
          type: 'cards',
          cards: [
            { title: 'Licensed Local Technicians', body: ['Professional pest control across Melbourne.'] },
            { title: 'Property-Specific Protection', body: ['Assess risk and suitable management options.'] },
            { title: 'Upfront Pricing', body: ['Scope and price agreed before work.'] },
            { title: 'Ongoing Inspection Advice', body: ['Discuss monitoring and future inspection needs.'] }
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
      title: 'Reduce termite risk at your property',
      blocks: [
        { type: 'text', text: '**Termite protection is a maintained system—not a one-off spray.**' },
        {
          type: 'text',
          text: 'Physical measures, monitored bait systems and chemical management systems work in different ways. None removes all termite risk. Landscaping, paving, soil level changes and new service penetrations can compromise existing protection.'
        },
        {
          type: 'text',
          text: 'A property-specific review should identify the current system, check available records, inspect risk conditions and explain the maintenance schedule. A treatment sticker alone cannot prove protection remains effective.'
        },
        { type: 'text', text: 'Call [0406 161 308](tel:+61406161308) to discuss your site and confirm an appropriate scope before booking.' }
      ]
    },
    {
      title: 'Why Termite Prevention Matters',
      blocks: [
        {
          type: 'cards',
          cards: [
            {
              title: 'Concealed entry',
              body: ['Termites can enter through hidden routes; protection and accessible inspection zones help manage risk.']
            },
            {
              title: 'Changes around the building',
              body: ['New paving, landscaping or service works can compromise existing protection or obscure inspection areas.']
            },
            { title: 'Moisture and timber contact', body: ['Drainage problems and timber near soil can create favourable conditions.'] },
            {
              title: 'Maintenance requirements',
              body: ['A management system requires ongoing inspection and maintenance rather than a lifetime guarantee.']
            }
          ]
        },
        { type: 'actions', links: [{ label: 'Get a Free Quote', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }] }
      ]
    },
    {
      id: 'methods', title: 'Termite Prevention and Management Options',
      blocks: [
        {
          type: 'cards',
          cards: [
            { title: 'Existing system review', body: ['Check available notices, certificates, previous treatments and accessible inspection zones.'] },
            { title: 'Site risk assessment', body: ['Assess moisture, construction, drainage, slab visibility and timber-to-ground contact.'] },
            {
              title: 'Chemical and monitored management options',
              body: ['Discuss registered chemical systems or monitoring approaches where suitable and within confirmed technician and installation authorisations.']
            },
            {
              title: 'Physical system enquiries',
              body: ['For building work or new barriers, confirm construction requirements and appropriate installer capability before proposing a system.']
            },
            {
              title: 'Ongoing inspection and maintenance',
              body: ['Set out recommended future checks and system maintenance in line with the chosen scope.']
            }
          ]
        }
      ]
    },
    {
      id: 'process', title: 'Termite Prevention Process – What’s Included',
      blocks: [
        { type: 'text', text: 'Protection should reflect construction, standards, owner responsibilities and access.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'Check what is already installed', body: ['Review system notices, earlier treatment certificates and records.'],
              more: { label: 'What this involves', text: ['Without documentation, the type, extent and age of protection may be unclear.'] }
            },
            {
              title: 'Assess site conditions',
              body: ['Review drainage, slab visibility, timber-to-ground contact and recent changes.'],
              more: { label: 'What this involves', text: ['Perimeter access and inspection zones are important even when barriers exist.'] }
            },
            {
              title: 'Compare management options',
              body: ['Discuss suitable monitoring or other lawful systems with a qualified provider.'],
              more: { label: 'What this involves', text: ['Selection depends on construction and whether the work is new-build or an existing structure.'] }
            },
            {
              title: 'Set future inspection and maintenance',
              body: ['Keep a documented schedule and avoid disturbing installed measures.'],
              more: { label: 'What this involves', text: ['Any system depends on ongoing attention; protection cannot be assumed indefinitely.'] }
            }
          ],
          numbered: true
        }
      ]
    },
    {
      id: 'pricing', title: 'Termite Prevention Pricing Melbourne',
      blocks: [
        {
          type: 'panel', title: 'Personalised service quote',
          body: [
            'Tell us about existing termite protection and any renovations or landscaping changes. We will discuss suitable management options and quote the agreed scope.',
            [
              'Building construction and perimeter',
              'Existing protection and documentation',
              'Proposed system or maintenance scope',
              'Access and site preparation'
            ],
            'Pricing depends on construction, existing protection, site conditions and the management system proposed.',
            '**What will the quote include?** We explain the proposed work, total amount payable, whether GST applies and any preparation requirements.',
            '**What about follow-up?** Any recommended follow-up and its cost will be explained in your proposed quote.',
            '**Specialist requirements** System installation requirements, authorisation, maintenance and future inspections will be confirmed in the proposed scope.',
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
      id: 'commercial', title: 'Termite prevention for Melbourne businesses',
      blocks: [
        { type: 'text', text: 'Termite management system enquiries for commercial and managed buildings' },
        {
          type: 'text',
          text: 'Building alterations, moisture and changes to inspection zones can affect termite management. Existing protection and construction conditions should guide any proposed prevention plan.'
        },
        {
          type: 'text',
          text: 'We can discuss available records, building conditions and suitable management options. Installation authorisation and specialist availability must be confirmed.'
        },
        { type: 'actions', links: [{ label: 'Discuss your premises', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }] },
        {
          type: 'cards',
          cards: [
            {
              title: 'Offices and commercial buildings',
              body: ['Review existing protection information, inspection zones and changes around the building.']
            },
            {
              title: 'Property managers and body corporates',
              body: ['Discuss maintenance records and inspection requirements across managed premises.']
            },
            {
              title: 'Renovations and construction projects',
              body: ['Discuss proposed alterations with the appropriate specialist before work affects existing protection.']
            },
            { title: 'Ongoing system maintenance', body: ['Discuss inspection schedules, monitoring and system-specific maintenance requirements.'] },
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
      id: 'preparation', title: 'Before choosing termite protection.',
      blocks: [
        { type: 'text', text: 'Gather existing termite protection records and flag recent changes to paving, drainage or landscaping.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'Before the visit',
              body: [
                [
                  'Gather past inspection reports and system certificates.',
                  'Provide access to relevant perimeter and subfloor areas.',
                  'Tell us about renovations, paving and landscaping.',
                  'Avoid disturbing suspected active termites.'
                ]
              ]
            },
            {
              title: 'After the visit',
              body: [
                [
                  'Keep management system documents and maintenance records.',
                  'Follow inspection and landscaping restrictions.',
                  'Repair leaks and drainage problems.',
                  'Book future inspections as advised.'
                ]
              ]
            }
          ]
        },
        {
          type: 'panel', title: 'Maintain inspection access and drainage.',
          body: [
            [
              '**Keep slab edges accessible:** Maintain clear inspection zones.',
              '**Improve drainage and ventilation:** Keep timber and mulch away from sensitive building interfaces where advised.',
              '**Review changes to landscaping:** Fix plumbing leaks promptly.',
              '**Retain system notices and reports:** Do not disturb installed termite management components.'
            ]
          ]
        }
      ]
    },
    {
      id: 'species', title: 'Know the conditions that increase termite risk',
      blocks: [
        { type: 'text', text: 'Property changes can create opportunities for concealed entry.' },
        {
          type: 'cards',
          cards: [
            { title: 'Timber and soil contact', body: ['Wood left against foundations can provide a concealed path and food source.'] },
            { title: 'Persistent moisture', body: ['Poor drainage, leaks and damp subfloors support conducive conditions.'] },
            { title: 'Raised beds and paving', body: ['New soil or paving can obscure visible inspection zones around building edges.'] },
            { title: 'Disturbed protection', body: ['Trenching, extensions and plumbing penetrations may alter the original system.'] }
          ]
        }
      ]
    },
    {
      title: 'How existing homes lose protection.',
      blocks: [
        { type: 'text', text: 'Sometimes the greatest termite risk comes from changes made after the original system was installed.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'Raised garden beds and paving',
              body: ['An attractive new garden can cover slab edges or bridge an inspection zone. Before piling soil or mulch against walls, check what visual access the existing management system requires. The solution may be a building or landscaping change rather than a new chemical treatment.']
            },
            {
              title: 'Plumbing works and excavations',
              body: ['New drains, extensions, decking supports and service trenches can cut across an installed barrier or disturb protected soil. Inform the relevant trade and management-system provider before excavation so the impact can be reviewed and any required reinstatement discussed.']
            },
            {
              title: 'Older houses with timber subfloors',
              body: ['Ventilation, plumbing leaks and stored timber beneath a house can create conducive conditions. Keeping access safe and available for inspection may help identify activity earlier. A physical or chemical system needs to be assessed in the context of actual building construction.']
            },
            {
              title: 'Records and maintenance schedules',
              body: ['A treatment notice or old invoice may help identify product or installation dates, but it is not proof of current complete protection. Keep system plans and inspection reports together, confirm any monitoring intervals and ask which actions could compromise coverage.']
            }
          ]
        }
      ]
    },
    {
      title: 'Conditions that compromise termite protection.',
      blocks: [
        { type: 'text', text: 'Changes to soil levels, inspection access and moisture conditions can affect existing protection.' },
        {
          type: 'cards',
          cards: [
            { title: 'Soil covering slab edges', body: ['Changed landscaping can bridge or hide inspection zones.'] },
            { title: 'Timber against foundations', body: ['Stored materials can give termites sheltered access.'] },
            { title: 'New service trenches', body: ['Plumbing, drainage and other works can interrupt installed systems.'] },
            { title: 'No maintenance records', body: ['An unknown old barrier cannot be assumed to remain protective.'] }
          ]
        }
      ]
    },
    {
      title: 'Why DIY termite prevention is not enough',
      blocks: [
        {
          type: 'text',
          text: 'Home maintenance can reduce conducive conditions but cannot substitute for a suitably designed and maintained termite management system. Existing protection and installation requirements need specialist assessment.'
        },
        { type: 'subheading', text: 'Before you buy a termite prevention package.' },
        { type: 'text', text: 'Termite prevention is a maintained management plan, not a promise that a building is termite-proof.' },
        { type: 'text', text: 'Contact us to discuss an appropriate plan and the proposed scope for your property.' },
        {
          type: 'cards',
          cards: [
            { title: 'Inspect first', body: ['Start with the actual building and existing system.'] },
            { title: 'Document coverage', body: ['Know which areas or components are protected.'] },
            { title: 'Understand limitations', body: ['Know what landscaping or construction can compromise.'] },
            { title: 'Budget for maintenance', body: ['Inspections or system servicing may be required later.'] }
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
              question: 'How much does termite prevention cost in Melbourne?',
              answer: ['A personalised quote is provided before booking. Specialist availability, authorisation where required, and final pricing are confirmed before booking. Pricing depends on construction, existing protection, site conditions and the management system proposed. We confirm the scope and price before booking.']
            },
            {
              question: 'Can you make my house termite-proof?',
              answer: ['No. Management systems reduce risk but cannot guarantee permanent prevention.']
            },
            {
              question: 'Does a new house still need inspections?',
              answer: ['Yes. Existing systems have maintenance and inspection recommendations.']
            },
            {
              question: 'Can adding garden soil affect protection?',
              answer: ['Yes. It can cover inspection zones or bridge some management measures.']
            },
            {
              question: 'Are termite bait stations maintenance-free?',
              answer: ['Many require scheduled monitoring or servicing. Ask the provider for the plan.']
            },
            {
              question: 'Can a renovation damage the barrier?',
              answer: ['Excavation and new service penetrations can interfere with systems; check before works begin.']
            },
            {
              question: 'Who can install a termite management system?',
              answer: ['The correct qualifications and Victorian authorisations must be verified for the particular work.']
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
      title: 'Professional termite prevention across Melbourne',
      blocks: [
        {
          type: 'text',
          text: 'We welcome residential and commercial termite prevention enquiries throughout metropolitan Melbourne. Specialist services and appointment availability are subject to confirmation. Choose your suburb to explore local pest control services.'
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
    title: 'Request a Termite Prevention Quote',
    text: ['Tell us about the building, any previous termite protection and planned changes to paving or landscaping. We will discuss suitable options.'],
    small: ['Personalised quotes · Metropolitan Melbourne', 'Appointments and service scope subject to confirmation.'],
    asideTitle: 'Tell us about your pest problem.',
    aside: [
      'We will discuss your site, explain the next step and confirm the proposed quote before any work.',
      'Use the form on this page or call us directly.'
    ],
    formTitle: 'Request your pest control quote.', formText: 'Leave your details and we’ll contact you to discuss your enquiry.',
    formCall: 'Prefer to talk? [Call 0406 161 308](tel:+61406161308)',
    formPrivacy: 'We use your details to respond to your enquiry. Read our [privacy information](/content/privacy-policy).',
    service: 'Termite Prevention'
  },
  related: [
    { label: 'Termite inspections', href: '/services/termite-inspections' },
    { label: 'Termite treatment', href: '/services/termite-treatment' },
    { label: 'Management systems', href: '/services/termite-barriers' }
  ]
};
