import { PageContent } from '../page-content.model';

export const page: PageContent = {
  pageNumber: 7, label: 'Cockroach Control', title: 'Cockroach Control in Melbourne',
  seoTitle: 'Cockroach Control Melbourne | A1 Termite & Pest Control',
  metaDescription: 'Professional cockroach control in Melbourne, including German cockroach infestations, targeted baiting, monitoring and follow-up.',
  hero: {
    lead: 'Get recurring cockroaches under control',
    text: 'Cockroaches hiding behind appliances or inside cupboards can keep breeding long after the visible insects are gone. We identify the species and target the areas supporting the infestation.',
    price: {
      label: 'Treatment pricing', value: 'Personalised quote',
      note: 'Your quote depends on the pest, property, infestation and agreed treatment scope.'
    },
    points: ['Melbourne property enquiries', 'Clear personalised quotes'], call: 'Call now · 0406 161 308'
  },
  sections: [
    {
      title: 'Why choose A1 for cockroach control?',
      blocks: [
        {
          type: 'cards',
          cards: [
            { title: 'Licensed Local Technicians', body: ['Professional pest control across Melbourne.'] },
            { title: 'Targeted Cockroach Treatments', body: ['Focus on hiding areas and breeding sites.'] },
            { title: 'Upfront Pricing', body: ['Scope and price agreed before work.'] },
            { title: 'Prevention & Follow-up Support', body: ['Guidance on sanitation and recurring activity.'] }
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
      title: 'Cockroach control at a glance',
      blocks: [
        {
          type: 'cards',
          cards: [
            {
              title: 'Signs to look for',
              body: ['Cockroach droppings, egg cases, live insects or repeated activity around cupboards, drains and appliances.']
            },
            {
              title: 'Treatment options',
              body: ['Species identification, targeted baiting or other suitable treatments and monitoring, depending on the infestation.']
            },
            {
              title: 'What to expect',
              body: ['Clear preparation and safety instructions, a personalised quote and follow-up recommendations where needed.']
            }
          ],
          columns: 3
        }
      ]
    },
    {
      title: 'Get rid of cockroaches at the source',
      blocks: [
        { type: 'text', text: '**The right cockroach treatment starts with the species.**' },
        {
          type: 'text',
          text: 'German cockroaches breed quickly indoors and favour warm harbourage near refrigerator motors, cupboard hinges, plumbing and food preparation areas. The insects you see at night can be a small part of the population hidden in narrow cracks.'
        },
        {
          type: 'text',
          text: 'Larger American, Australian and oriental cockroaches often involve damp voids, drainage, garages or outdoor entry points. Treating a kitchen bench when the main problem is under the building will not address the cause.'
        },
        { type: 'text', text: 'Call [0406 161 308](tel:+61406161308) to discuss your site and confirm an appropriate scope before booking.' }
      ]
    },
    {
      title: 'Why Cockroach Control Should Not Wait',
      blocks: [
        {
          type: 'cards',
          cards: [
            {
              title: 'Rapid indoor breeding',
              body: ['German cockroaches can build established populations in warm, protected kitchen and appliance spaces.']
            },
            { title: 'Food hygiene', body: ['Cockroaches can move between waste, drains and food storage or preparation areas.'] },
            {
              title: 'Persistent infestations',
              body: ['Egg cases and concealed harbourages can survive an approach that only kills visible insects.']
            },
            { title: 'Business disruption', body: ['Recurring activity in food premises can undermine hygiene and customer confidence.'] }
          ]
        },
        { type: 'actions', links: [{ label: 'Get a Free Quote', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }] }
      ]
    },
    {
      id: 'methods', title: 'Our Professional Cockroach Treatment Methods',
      blocks: [
        {
          type: 'cards',
          cards: [
            {
              title: 'Professional gel baiting',
              body: ['Choose bait for the identified species and concentrate on harbourages where cockroaches are feeding and breeding.']
            },
            { title: 'Monitoring traps', body: ['Use inspection and monitoring to locate hotspots and review how activity changes after treatment.'] },
            {
              title: 'Targeted residual and dust treatments',
              body: ['Where appropriate, apply registered products to permitted cracks, sheltered areas and entry routes, avoiding food-contact surfaces.']
            },
            {
              title: 'German cockroach management',
              body: ['A persistent indoor infestation may need staged treatment, with preparation and follow-up planned around breeding sites.']
            },
            {
              title: 'External cockroach management',
              body: ['For species entering from outdoors, inspect drainage, subfloor and building access points and address conditions that favour entry.']
            }
          ]
        }
      ]
    },
    {
      id: 'process', title: 'Cockroach Control Process – What’s Included',
      blocks: [
        { type: 'text', text: 'Food and water reduction, species identification and careful product selection all influence the outcome.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'Find the breeding areas',
              body: ['Inspect cupboard joints, behind fridge motors, plumbing penetrations and other warm, sheltered locations.'],
              more: {
                label: 'What this involves',
                text: ['We look for egg cases, droppings, cast skins and concentrated night activity. Monitoring traps can help distinguish where insects are breeding from where they wander.']
              }
            },
            {
              title: 'Remove conditions that sustain activity',
              body: ['Assess food residues, leaking pipes, condensation and cluttered packaging.'],
              more: {
                label: 'What this involves',
                text: ['Access to water can sustain cockroaches even after surfaces are cleaned. In a commercial kitchen, equipment cleaning and deliveries also matter.']
              }
            },
            {
              title: 'Select bait or suitable harbourage treatment',
              body: ['Use targeted bait, dust or approved residual products where appropriate to the identified species.'],
              more: {
                label: 'What this involves',
                text: ['German cockroach management often relies on bait placed close to activity. Food-contact surfaces should not be treated, and indiscriminate space spraying may miss concealed harbourage.']
              }
            },
            {
              title: 'Review results and follow up where needed',
              body: ['Explain expected response and whether monitoring or another visit is recommended.'],
              more: {
                label: 'What this involves',
                text: ['A persistent German cockroach infestation may require staged work. Applying household aerosols over bait placements can interfere with the plan.']
              }
            }
          ],
          numbered: true
        }
      ]
    },
    {
      id: 'pricing', title: 'Cockroach Control Pricing Melbourne',
      blocks: [
        {
          type: 'panel', title: 'Personalised service quote',
          body: [
            'Tell us where cockroaches are appearing, especially kitchens, bathrooms and appliances. We will explain the proposed treatment and price before booking.',
            ['Cockroach species and breeding activity', 'Number of affected rooms', 'Kitchen or commercial access', 'Treatment and follow-up visits'],
            'Pricing depends on cockroach species, breeding activity, affected rooms and follow-up requirements.',
            '**What will the quote include?** We explain the proposed work, total amount payable, whether GST applies and any preparation requirements.',
            '**What about follow-up?** Any recommended follow-up and its cost will be explained in your proposed quote.',
            '**Service scope** Commercial kitchens may require additional access and coordination; these requirements are confirmed in your quote.',
            'Your price depends on the property, infestation and treatment required and is confirmed before booking.'
          ],
          actions: [{ label: 'Get a Free Quote', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }]
        }
      ]
    },
    {
      blocks: [
        {
          type: 'panel', tone: 'dark', title: 'Need help with cockroaches?',
          body: ['Discuss your property and request a personalised quote.'],
          actions: [{ label: 'Call 0406 161 308', href: 'tel:+61406161308' }, { label: 'Get a free quote', href: '#quote' }]
        }
      ]
    },
    {
      id: 'commercial', title: 'Cockroach control for Melbourne businesses',
      blocks: [
        { type: 'text', text: 'Professional cockroach control for restaurants, cafes, offices and commercial properties' },
        {
          type: 'text',
          text: 'Cockroach infestations can create hygiene concerns, particularly around food storage, preparation areas and equipment. Recurring activity often requires attention to concealed breeding sites, food and moisture sources.'
        },
        {
          type: 'text',
          text: 'We assess reported activity and discuss targeted treatment options suited to the species, premises, access and food-handling requirements.'
        },
        { type: 'actions', links: [{ label: 'Discuss your premises', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }] },
        {
          type: 'cards',
          cards: [
            {
              title: 'Restaurants, cafes and food businesses',
              body: ['Assess activity around kitchen equipment, cupboards, drains and waste areas. Plan suitable treatment around food-handling requirements.']
            },
            {
              title: 'Offices, retail stores and warehouses',
              body: ['Inspect staff kitchens, storage areas, plumbing gaps and other locations where cockroaches are reported.']
            },
            {
              title: 'Schools and childcare centres',
              body: ['Plan assessment and treatment around occupancy, access and product-specific safety requirements.']
            },
            {
              title: 'Ongoing commercial pest management',
              body: ['Discuss scheduled inspections, monitoring, targeted treatments and service reporting for recurring activity.']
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
      id: 'preparation', title: 'Prepare your kitchen for treatment.',
      blocks: [
        { type: 'text', text: 'Clear access to affected cupboards and appliances as instructed so concealed harbourages can be inspected.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'Before the visit',
              body: [
                [
                  'Clear access beneath sinks and around affected appliances.',
                  'Store exposed food and utensils as directed.',
                  'Tell the technician about pets, children and sensitive areas.',
                  'Avoid applying over-the-counter sprays over planned bait placements.'
                ]
              ]
            },
            {
              title: 'After the visit',
              body: [
                [
                  'Keep bait placements undisturbed where instructed.',
                  'Clean crumbs and spills promptly and seal stored food.',
                  'Repair leaks and reduce standing water.',
                  'Follow monitoring and re-entry instructions.'
                ]
              ]
            }
          ]
        },
        {
          type: 'panel', title: 'Stop the conditions that attract cockroaches.',
          body: [
            [
              '**Seal food and remove waste:** Seal food and remove rubbish regularly.',
              '**Repair leaks and condensation:** Repair leaking taps and damp cabinetry.',
              '**Close suitable plumbing gaps:** Close gaps around pipe penetrations.',
              '**Inspect packaging and deliveries:** Inspect deliveries, packaging and second-hand appliances.'
            ]
          ]
        }
      ]
    },
    {
      id: 'species', title: 'Know the cockroaches around your property',
      blocks: [
        { type: 'text', text: 'Look at size, colour, location and evidence of breeding before assuming every cockroach is the same.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'German cockroaches',
              body: ['Small tan insects with two dark stripes behind the head. They can establish breeding populations in kitchen and appliance voids.']
            },
            {
              title: 'Large brown cockroaches',
              body: ['American and Australian cockroaches may enter from drainage areas, subfloors, outdoor vegetation or building voids.']
            },
            {
              title: 'Damp, ground-level activity',
              body: ['Oriental cockroaches are usually darker and associated with moist subfloors, drains and sheltered external locations.']
            },
            {
              title: 'Droppings and egg cases',
              body: ['Pepper-like droppings, shed skins and egg cases reveal harbourage even when insects are not visible.']
            }
          ]
        }
      ]
    },
    {
      title: 'Why treatment differs by cockroach species.',
      blocks: [
        {
          type: 'text',
          text: 'A kitchen infestation and an occasional large outdoor cockroach call for different investigations. Understanding the distinction helps avoid paying for an unsuitable treatment.'
        },
        {
          type: 'cards',
          cards: [
            {
              title: 'German cockroaches behind appliances',
              body: ['These small tan cockroaches often shelter near heat and water: fridge compressors, cooker gaps, cabinet hinges and under-sink penetrations. Their rapid reproduction makes placement of suitable baits and follow-up monitoring particularly important. A single surface spray may kill visible adults but leave hidden cockroaches and egg cases unaffected.']
            },
            {
              title: 'Larger cockroaches from outdoors',
              body: ['American and Australian cockroaches may be linked to drainage, subfloor voids, roofs, gardens or building access rather than the same indoor breeding pattern. Inspection focuses on damp harbourage, entry gaps and the conditions around the building. Treatment may involve selected access routes or harbourage, not simply every cupboard.']
            },
            {
              title: 'Restaurants and shared premises',
              body: ['Commercial kitchens present difficult harbourage around equipment and require careful compliance with food-contact restrictions. In apartments or shared buildings, insects can move through adjoining services and walls. Identifying the true source can determine whether a single-unit treatment is likely to provide lasting control.']
            },
            {
              title: 'What good aftercare looks like',
              body: ['After appropriate treatment, avoid spraying over gel bait placements. Remove food residues from behind equipment, repair leaks and maintain closed bins. Record any live insects or fresh droppings in previously affected areas; this gives a technician useful information for follow-up decisions.']
            }
          ]
        }
      ]
    },
    {
      title: 'Where cockroaches leave evidence.',
      blocks: [
        { type: 'text', text: 'Regular sightings, droppings and activity around appliances can help identify where cockroaches are hiding.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'Daytime sightings',
              body: ['Activity in daylight can indicate a substantial hidden population, especially with German cockroaches.']
            },
            { title: 'Dark marks near hinges', body: ['Pepper-like droppings and smears may be visible around cupboard edges and appliances.'] },
            { title: 'Egg cases and small nymphs', body: ['Finding juveniles suggests breeding near the location, not just one visiting insect.'] },
            {
              title: 'Drain or outdoor entry',
              body: ['A large roach appearing near a drain may call for a different investigation from a kitchen infestation.']
            }
          ]
        }
      ]
    },
    {
      title: 'Why DIY cockroach treatments often fail',
      blocks: [
        {
          type: 'text',
          text: 'A surface spray may kill visible cockroaches while leaving concealed breeding sites and egg cases unaffected. Species identification, suitable treatment and monitoring help address the source.'
        },
        { type: 'subheading', text: 'What makes a cockroach treatment useful?' },
        { type: 'text', text: 'A targeted cockroach plan focuses on breeding sites, food and moisture sources, and follow-up where needed.' },
        { type: 'text', text: 'Contact us to discuss an appropriate plan and the proposed scope for your property.' },
        {
          type: 'cards',
          cards: [
            { title: 'Species-based approach', body: ['An indoor-breeding German cockroach is different from a large roach entering via drains.'] },
            { title: 'Harbourage focused', body: ['Inspecting the hidden sources rather than only visible insects.'] },
            { title: 'Food-area precautions', body: ['Appropriate placement around food handling, children, pets and sensitive surfaces.'] },
            { title: 'Clear follow-up', body: ['Practical monitoring and an explanation of when a return visit may be appropriate.'] }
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
              question: 'How much does cockroach control cost in Melbourne?',
              answer: ['Your price depends on the property, infestation and treatment required and is confirmed before booking. Pricing depends on cockroach species, breeding activity, affected rooms and follow-up requirements. We confirm the scope and price before booking.']
            },
            {
              question: 'Why do German cockroaches keep returning?',
              answer: ['They breed rapidly in warm, protected gaps near water and food. Baiting, cleaning, sealing and follow-up may all be needed.']
            },
            {
              question: 'Will you spray the kitchen benches?',
              answer: ['Food-contact surfaces are not appropriate locations for cockroach pesticide applications. A technician targets permitted harbourage and travel routes.']
            },
            {
              question: 'Are gel baits better than general spraying?',
              answer: ['For suitable indoor cockroach infestations, bait placement can reach hidden populations. The best approach depends on the species and property.']
            },
            {
              question: 'Should I empty my cupboards?',
              answer: ['We will tell you which cupboards need access. Protect food, utensils and pet bowls as instructed.']
            },
            {
              question: 'What if roaches come through drains?',
              answer: ['The source may be damp subfloors, drainage or outdoor access rather than a breeding population behind the kitchen cupboards.']
            },
            {
              question: 'Do commercial kitchens need a different approach?',
              answer: ['Yes. Site access, cleaning, food storage, equipment gaps and product-label restrictions are important.']
            }
          ]
        },
        {
          type: 'panel', title: 'Have a question?', body: ['Speak with our team or request your personalised quote.'],
          actions: [{ label: 'Get a free quote', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }]
        },
        {
          type: 'text',
          text: 'Technical reference: [official Australian or Victorian guidance](https://www.health.vic.gov.au/environmental-health/cockroaches-pest-control).'
        }
      ]
    },
    {
      title: 'Professional cockroach control across Melbourne',
      blocks: [
        {
          type: 'text',
          text: 'We provide residential and commercial cockroach control throughout metropolitan Melbourne. Choose your suburb to explore local pest control services.'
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
                { label: 'Restaurants and cafes', href: '/services/commercial-restaurant-pest-control' },
                { label: 'Food manufacturing', href: '/services/commercial-food-manufacturing-pest-control' },
                { label: 'Property managers and strata', href: '/services/commercial-property-manager-pest-control' },
                { label: 'Childcare centres', href: '/services/commercial-childcare-pest-control' },
                { label: 'Offices and retail', href: '/services/commercial-office-retail-pest-control' },
                { label: 'Hotels and accommodation', href: '/services/commercial-hotel-pest-control' },
                { label: 'Warehouses and logistics', href: '/services/commercial-warehouse-pest-control' },
                { label: 'Schools and education', href: '/services/commercial-school-pest-control' }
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
    title: 'Request a Cockroach Control Quote',
    text: ['Tell us where you see cockroaches, whether they appear during the day and whether small insects or egg cases are present.'],
    small: ['Personalised quotes · Metropolitan Melbourne', 'Appointments and service scope subject to confirmation.'],
    asideTitle: 'Tell us about your pest problem.',
    aside: [
      'We will discuss your site, explain the next step and confirm the proposed quote before any work.',
      'Use the form on this page or call us directly.'
    ],
    formTitle: 'Request your pest control quote.', formText: 'Leave your details and we’ll contact you to discuss your enquiry.',
    formCall: 'Prefer to talk? [Call 0406 161 308](tel:+61406161308)',
    formPrivacy: 'We use your details to respond to your enquiry. Read our [privacy information](/content/privacy-policy).',
    service: 'Cockroach Control'
  },
  related: [
    { label: 'Residential pest control', href: '/services/residential-pest-control' },
    { label: 'Commercial pest control', href: '/services/commercial-pest-control' },
    { label: 'General pest control', href: '/services/general-pest-control' }
  ]
};
