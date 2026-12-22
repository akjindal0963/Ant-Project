import { PageContent } from '../page-content.model';

export const page: PageContent = {
  pageNumber: 8, label: 'Rodent Control', title: 'Rat & Mouse Control in Melbourne',
  seoTitle: 'Rat & Mouse Control Melbourne | A1 Termite & Pest Control',
  metaDescription: 'Rat and mouse control in Melbourne. Rodent inspections, trapping, secured baiting, monitoring and practical entry prevention.',
  hero: {
    lead: 'Stop recurring rats and mice around your property',
    text: 'Droppings in the pantry, gnaw marks or scratching in the roof? We investigate movement routes, nesting areas and entry points, then recommend targeted control and practical prevention.',
    price: {
      label: 'Treatment pricing', value: 'Personalised quote',
      note: 'Your quote depends on the pest, property, infestation and agreed treatment scope.'
    },
    points: ['Melbourne property enquiries', 'Clear personalised quotes'], call: 'Call now · 0406 161 308'
  },
  sections: [
    {
      title: 'Why choose A1 for rodent control?',
      blocks: [
        {
          type: 'cards',
          cards: [
            { title: 'Licensed Local Technicians', body: ['Professional pest control across Melbourne.'] },
            { title: 'Targeted Rodent Management', body: ['Assess entry points and signs of rat or mouse activity.'] },
            { title: 'Upfront Pricing', body: ['Scope and price agreed before work.'] },
            { title: 'Monitoring & Prevention', body: ['Guidance on exclusion and further monitoring.'] }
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
      title: 'Get rid of rats and mice at the source',
      blocks: [
        { type: 'text', text: '**A rat problem needs more than bait in the roof.**' },
        {
          type: 'text',
          text: 'Roof rats can climb into ceiling voids, Norway rats often use ground-level spaces and burrows, and house mice can pass through very narrow gaps around plumbing or doors. The location of droppings, gnawing and movement helps identify the animal.'
        },
        {
          type: 'text',
          text: 'Control should combine species identification, monitored trapping or baiting where appropriate, food management and entry-proofing advice. Without exclusion, another animal can follow the same route into the property.'
        },
        { type: 'text', text: 'Call [0406 161 308](tel:+61406161308) to discuss your site and confirm an appropriate scope before booking.' }
      ]
    },
    {
      title: 'Why Rodent Control Should Not Wait',
      blocks: [
        {
          type: 'cards',
          cards: [
            { title: 'Food contamination', body: ['Rodents can contaminate food and surfaces through droppings, urine and movement.'] },
            {
              title: 'Damage to property',
              body: ['Gnawing can damage packaging, insulation and building materials; damaged wiring should be assessed by an electrician.']
            },
            {
              title: 'Hidden nesting areas',
              body: ['Roof spaces, wall cavities and storage areas can harbour rodents even when sightings are infrequent.']
            },
            { title: 'Recurring access', body: ['Unaddressed openings and food sources can sustain activity or allow new rodents to enter.'] }
          ]
        },
        { type: 'actions', links: [{ label: 'Get a Free Quote', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }] }
      ]
    },
    {
      id: 'methods', title: 'Our Professional Rodent Control Methods',
      blocks: [
        {
          type: 'cards',
          cards: [
            {
              title: 'Inspection and identification',
              body: ['Use droppings, gnaw marks, movement evidence and accessible nesting areas to distinguish likely rat or mouse activity.']
            },
            { title: 'Trapping', body: ['Select and position suitable professional traps where indicated, accounting for people, pets and access.'] },
            {
              title: 'Secured bait stations',
              body: ['Where appropriate, use registered rodent control products in suitable secured stations, following label and site requirements.']
            },
            {
              title: 'Monitoring and review',
              body: ['Assess activity and treatment response; commercial sites may benefit from scheduled monitoring.']
            },
            {
              title: 'Entry-point prevention',
              body: ['Identify gaps and access routes and recommend proofing or repairs when safe and appropriate.']
            }
          ]
        }
      ]
    },
    {
      id: 'process', title: 'Rat & Mouse Control Process – What’s Included',
      blocks: [
        { type: 'text', text: 'Rodent control is a site-management plan, not a permanent result from a one-time bait drop.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'Inspect movement and likely entry',
              body: ['Assess accessible roof edges, door seals, service gaps, droppings and gnaw marks.'],
              more: {
                label: 'What this involves',
                text: ['Roof lines and external penetrations can be just as important as the indoor room where a rodent is heard.']
              }
            },
            {
              title: 'Reduce food and nesting opportunities',
              body: ['Check rubbish, pet feed, pantry containers, fallen fruit and clutter.'],
              more: {
                label: 'What this involves',
                text: ['Stored grain or food scraps can support activity despite trapping or baiting. Commercial sites also need waste and loading-door attention.']
              }
            },
            {
              title: 'Select trapping or secured baiting',
              body: ['Use appropriately positioned traps or approved bait stations where suitable.'],
              more: {
                label: 'What this involves',
                text: ['Rodenticides must be kept from children, pets and wildlife. Glue traps for capturing animals are prohibited in Victoria.']
              }
            },
            {
              title: 'Monitor and discuss exclusion work',
              body: ['Assess new signs and recommend suitable proofing repairs when the timing is right.'],
              more: {
                label: 'What this involves',
                text: ['Sealing too early can leave animals inside inaccessible voids; some roof or building repairs are separate trade work.']
              }
            }
          ],
          numbered: true
        }
      ]
    },
    {
      id: 'pricing', title: 'Rat & Mouse Control Pricing Melbourne',
      blocks: [
        {
          type: 'panel', title: 'Personalised service quote',
          body: [
            'Tell us where you have seen droppings, gnaw marks or heard scratching. We will explain the proposed control and monitoring scope.',
            [
              'Property size and access',
              'Rodent species and extent of activity',
              'Trapping or bait-station requirements',
              'Monitoring and additional visits'
            ],
            'Pricing depends on the extent of activity, affected areas, access points and monitoring requirements.',
            '**What will the quote include?** We explain the proposed work, total amount payable, whether GST applies and any preparation requirements.',
            '**What about follow-up?** Any recommended follow-up and its cost will be explained in your proposed quote.',
            '**Service scope** Monitoring and any recommended entry-point repairs or additional visits will be discussed before booking.',
            'Your price depends on the property, infestation and treatment required and is confirmed before booking.'
          ],
          actions: [{ label: 'Get a Free Quote', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }]
        }
      ]
    },
    {
      blocks: [
        {
          type: 'panel', tone: 'dark', title: 'Need help with rats and mice?',
          body: ['Discuss your property and request a personalised quote.'],
          actions: [{ label: 'Call 0406 161 308', href: 'tel:+61406161308' }, { label: 'Get a free quote', href: '#quote' }]
        }
      ]
    },
    {
      id: 'commercial', title: 'Rat and mouse control for Melbourne businesses',
      blocks: [
        { type: 'text', text: 'Targeted rodent control for food businesses, warehouses, offices and commercial premises' },
        {
          type: 'text',
          text: 'Rodent activity can create hygiene concerns, damage stored goods and disrupt operations. Identifying movement routes, entry points and food sources is important for recurring problems.'
        },
        {
          type: 'text',
          text: 'We discuss suitable inspection, trapping or secured baiting options, monitoring and prevention based on the premises and operational needs.'
        },
        { type: 'actions', links: [{ label: 'Discuss your premises', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }] },
        {
          type: 'cards',
          cards: [
            {
              title: 'Restaurants, cafes and food businesses',
              body: ['Assess activity around food storage, waste areas, equipment and likely entry routes.']
            },
            { title: 'Offices, retail stores and warehouses', body: ['Inspect loading areas, storage, staff kitchens and accessible entry points.'] },
            {
              title: 'Schools and childcare centres',
              body: ['Discuss suitable control measures with attention to occupancy, access and secured placements.']
            },
            {
              title: 'Ongoing commercial rodent management',
              body: ['Discuss scheduled monitoring, service reporting and recommendations for reducing repeat activity.']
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
      id: 'preparation', title: 'Before the rodent inspection.',
      blocks: [
        { type: 'text', text: 'Share the locations of suspected activity and keep children and pets away from affected areas.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'Before the visit',
              body: [
                [
                  'Tell us where noises, droppings or gnawing have been noticed.',
                  'Keep pets and children away from suspect droppings and bait areas.',
                  'Store food and pet feed in sealed containers.',
                  'Do not sweep or vacuum dry rodent droppings; seek safe cleanup guidance.'
                ]
              ]
            },
            {
              title: 'After the visit',
              body: [
                [
                  'Do not disturb secured bait stations or traps.',
                  'Follow safe handling instructions for any dead rodents.',
                  'Seal suitable access points when the control plan allows.',
                  'Monitor activity and remove accessible food sources.'
                ]
              ]
            }
          ]
        },
        {
          type: 'panel', title: 'Keep rodents from returning.',
          body: [
            [
              '**Seal food and animal feed:** Seal gaps around pipes, doors and roof edges.',
              '**Manage bins and fallen fruit:** Store food, grain and pet feed securely.',
              '**Check doors and service gaps:** Manage rubbish and fallen fruit.',
              '**Reduce sheltered clutter:** Reduce clutter and nesting sites around buildings.'
            ]
          ]
        }
      ]
    },
    {
      id: 'species', title: 'Know the rodents around your property',
      blocks: [
        { type: 'text', text: 'Listen to the location of noises and look at physical signs before choosing a method.' },
        {
          type: 'cards',
          cards: [
            { title: 'Roof rats', body: ['Climbers associated with roof voids, upper-storey access, trees and overhead services.'] },
            { title: 'Norway rats', body: ['Larger ground-level rats that may use burrows, sheds, rubbish areas and drains.'] },
            {
              title: 'House mice',
              body: ['Smaller rodents often nesting near stored food, drawers and wall voids. Even small gaps can allow entry.']
            },
            {
              title: 'Possum lookalikes',
              body: ['Heavy thumping in a roof may indicate a protected possum rather than a rodent; the distinction changes what is lawful.']
            }
          ]
        }
      ]
    },
    {
      title: 'Rodent control in different parts of a property.',
      blocks: [
        { type: 'text', text: 'The appropriate response depends on whether activity is in a roof, pantry, garage or commercial storage area.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'Scratching in a ceiling',
              body: ['Roof rats may travel along branches, gutters, cable routes and gaps in roof edges. An inspection should distinguish their movement from a possum’s heavier thumping and check how animals get into the cavity. Baiting without identifying access points can leave the property vulnerable to re-entry.']
            },
            {
              title: 'Droppings in a kitchen',
              body: ['House mice can nest behind cabinets, inside wall voids and near stored food, passing through very narrow openings. Food storage, trap placement and service-penetration sealing become important. Droppings require appropriate precautions: do not dry-sweep or vacuum contaminated material.']
            },
            {
              title: 'Activity near bins or ground drains',
              body: ['Norway rats are often associated with rubbish, sheds, soil burrows and ground-level spaces. Waste management and structural access may be more important than traps placed high in the ceiling. A technician should consider outdoor harbourage and non-target wildlife risk before recommending bait.']
            },
            {
              title: 'Warehouses and loading docks',
              body: ['Roller-door gaps, pallets, packaging and food-related stock can create rodent access and nesting opportunities. Secured monitoring and sanitation should fit the site\'s operations, with particular attention to stock contamination, bait placement records and scheduled checks.']
            }
          ]
        }
      ]
    },
    {
      title: 'Clues that reveal rodent activity.',
      blocks: [
        { type: 'text', text: 'Droppings, gnaw marks and scratching sounds can help identify rodent activity and likely movement routes.' },
        {
          type: 'cards',
          cards: [
            { title: 'Droppings and trails', body: ['Location, size and newness can indicate active movement; do not dry-sweep droppings.'] },
            { title: 'Roof scratching', body: ['Overhead movement may suggest roof rats, but possums must be ruled out.'] },
            { title: 'Gnawed materials', body: ['Chewed cartons, food packets or cables can reveal where rodents travel.'] },
            { title: 'Outdoor entry points', body: ['Gaps near pipes, doors, eaves and bins can explain recurring activity.'] }
          ]
        }
      ]
    },
    {
      title: 'Why DIY rodent treatments often fail',
      blocks: [
        {
          type: 'text',
          text: 'Catching individual rodents may not address access points, nesting areas or food sources. A site-specific control and monitoring plan can help reduce recurring activity.'
        },
        { type: 'subheading', text: 'Four things a rodent plan should explain.' },
        { type: 'text', text: 'A rodent control plan considers access, food sources and ongoing activity, not just visible rodents.' },
        { type: 'text', text: 'Contact us to discuss an appropriate plan and the proposed scope for your property.' },
        {
          type: 'cards',
          cards: [
            { title: 'Which animal is present', body: ['House mouse, roof rat, Norway rat or possible wildlife.'] },
            { title: 'Where it enters', body: ['Gaps at doors, roofing, pipes and storage edges.'] },
            { title: 'How control is monitored', body: ['Safe placement, checking and retrieval of traps or stations.'] },
            { title: 'How recurrence is reduced', body: ['Food storage, waste management and suitable proofing.'] }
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
              question: 'How much does rat and mouse control cost in Melbourne?',
              answer: ['Your price depends on the property, infestation and treatment required and is confirmed before booking. Pricing depends on the extent of activity, affected areas, access points and monitoring requirements. We confirm the scope and price before booking.']
            },
            {
              question: 'How do you tell whether it is a rat or a possum?',
              answer: ['Droppings, gnaw marks, noises and access routes provide clues. Identification is important before control.']
            },
            {
              question: 'Are bait stations safe for dogs?',
              answer: ['Rodenticides can harm pets and wildlife. Suitable secured placement and product-specific precautions reduce but cannot eliminate risk.']
            },
            {
              question: 'Can you seal every hole on the first visit?',
              answer: ['The timing depends on current activity and whether animals might be trapped inside. Some repairs need a separate trade.']
            },
            {
              question: 'Can you use glue traps in Victoria?',
              answer: ['Victorian Health states that using glue traps to capture animals is prohibited in Victoria.']
            },
            {
              question: 'Should I vacuum dry droppings?',
              answer: ['Avoid dry sweeping or vacuuming potentially contaminated droppings; seek current official safe cleanup guidance.']
            },
            {
              question: 'Will a single visit permanently solve a rodent problem?',
              answer: ['Not necessarily. Monitoring and entry-point reduction are often essential to longer-term control.']
            }
          ]
        },
        {
          type: 'panel', title: 'Have a question?', body: ['Speak with our team or request your personalised quote.'],
          actions: [{ label: 'Get a free quote', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }]
        },
        {
          type: 'text',
          text: 'Technical reference: [official Australian or Victorian guidance](https://www.health.vic.gov.au/environmental-health/rodents-pest-control).'
        }
      ]
    },
    {
      title: 'Professional rat & mouse control across Melbourne',
      blocks: [
        {
          type: 'text',
          text: 'We provide residential and commercial rat & mouse control throughout metropolitan Melbourne. Choose your suburb to explore local pest control services.'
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
                { label: 'Warehouses and logistics', href: '/services/commercial-warehouse-pest-control' },
                { label: 'Food manufacturing', href: '/services/commercial-food-manufacturing-pest-control' },
                { label: 'Offices and retail', href: '/services/commercial-office-retail-pest-control' },
                { label: 'Restaurants and cafes', href: '/services/commercial-restaurant-pest-control' },
                { label: 'Childcare centres', href: '/services/commercial-childcare-pest-control' },
                { label: 'Hotels and accommodation', href: '/services/commercial-hotel-pest-control' },
                { label: 'Schools and education', href: '/services/commercial-school-pest-control' },
                { label: 'Property managers and strata', href: '/services/commercial-property-manager-pest-control' }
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
    title: 'Request a Rat & Mouse Control Quote',
    text: ['Tell us about droppings, noises, sightings and the areas affected. We will discuss a rodent control plan for your home or business.'],
    small: ['Personalised quotes · Metropolitan Melbourne', 'Appointments and service scope subject to confirmation.'],
    asideTitle: 'Tell us about your pest problem.',
    aside: [
      'We will discuss your site, explain the next step and confirm the proposed quote before any work.',
      'Use the form on this page or call us directly.'
    ],
    formTitle: 'Request your pest control quote.', formText: 'Leave your details and we’ll contact you to discuss your enquiry.',
    formCall: 'Prefer to talk? [Call 0406 161 308](tel:+61406161308)',
    formPrivacy: 'We use your details to respond to your enquiry. Read our [privacy information](/content/privacy-policy).',
    service: 'Rodent Control'
  },
  related: [
    { label: 'Residential pest control', href: '/services/residential-pest-control' },
    { label: 'Commercial pest control', href: '/services/commercial-pest-control' }
  ]
};
