import { PageContent } from '../page-content.model';

export const page: PageContent = {
  pageNumber: 6, label: 'Ant Control', title: 'Professional ant control Melbourne',
  seoTitle: 'Ant Control Melbourne | Professional Ant Treatments | A1',
  metaDescription: 'Get recurring ants under control with Melbourne pest control services. Professional ant baiting, nest treatments and flexible appointments. Get a free quote.',
  hero: {
    lead: 'Professional ant control for homes and businesses across Melbourne.',
    text: 'Stop dealing with the same ant problem week after week. Our technicians investigate nesting sites, identify the species and select targeted treatments to control infestations at their source.',
    price: {
      label: 'Treatment pricing', value: 'Personalised quote',
      note: 'Your quote depends on the pest, property, infestation and agreed treatment scope.'
    },
    points: ['Residential & commercial', 'Free personalised quotes'], call: 'Call now · 0406 161 308'
  },
  sections: [
    {
      title: 'Why choose A1 for ant control?',
      blocks: [
        {
          type: 'cards',
          cards: [
            { title: 'Licensed Local Technicians', body: ['Professional pest control across Melbourne.'] },
            { title: 'Targeted Ant Treatments', body: ['Focus on ant trails, nests and colonies.'] },
            { title: 'Upfront Pricing', body: ['Scope and price agreed before work.'] },
            { title: 'Prevention & Follow-up Support', body: ['Advice to reduce recurring ant activity.'] }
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
            { label: 'Ant species', href: '#species' },
            { label: 'FAQs', href: '#faqs' }
          ]
        }
      ]
    },
    {
      title: 'Get rid of ants at the source',
      blocks: [
        {
          type: 'text',
          text: 'Ants around your kitchen, bathroom or outdoor entertaining area can be frustrating, particularly when they return shortly after cleaning or spraying.'
        },
        {
          type: 'text',
          text: 'The ants you see are often workers searching for food and water, while the colony remains hidden elsewhere. We investigate where ants are nesting, how they enter and what attracts them.'
        },
        {
          type: 'text',
          text: 'Whether you have a household infestation or persistent activity in a commercial building, we recommend treatment based on the problem.'
        }
      ]
    },
    {
      title: 'Why ant control should not wait',
      blocks: [
        { type: 'text', text: 'Early intervention can help address an established colony before activity spreads further.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'Food contamination',
              body: ['Ants can travel through waste areas and outdoor surfaces before entering kitchens and food preparation areas.']
            },
            { title: 'Expanding colonies', body: ['Some species establish multiple interconnected nests throughout a property.'] },
            { title: 'Hidden infestations', body: ['Colonies can develop behind cupboards, inside wall cavities and beneath paving.'] },
            {
              title: 'Electrical & appliance problems',
              body: ['Certain species can nest around electrical components and contribute to equipment faults.']
            },
            { title: 'Bites & stings', body: ['Some outdoor species can bite or deliver painful stings when disturbed.'] },
            {
              title: 'Business hygiene concerns',
              body: ['Ants in food-handling premises can create hygiene problems and affect customer confidence.']
            }
          ],
          columns: 3
        },
        { type: 'actions', links: [{ label: 'Get a Free Quote', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }] }
      ]
    },
    {
      id: 'methods', title: 'Our professional ant treatment methods',
      blocks: [
        {
          type: 'text',
          text: 'Different ants respond to different control methods. We select products and techniques based on species, nesting behaviour and property conditions.'
        },
        {
          type: 'cards',
          cards: [
            {
              title: 'Professional gel baiting',
              body: ['Foraging ants collect suitable bait and can transfer it to other members of the colony. Bait selection depends on species and feeding preferences.']
            },
            {
              title: 'Residual & external perimeter treatments',
              body: ['Targeted applications around suitable travel routes, external walls and entry points help manage ants moving into and around buildings.']
            },
            {
              title: 'Specialised dust treatments',
              body: ['Professional dust formulations may be used for concealed infestations where product directions and site conditions permit.']
            },
            {
              title: 'Direct nest treatments',
              body: ['Accessible nests around gardens, lawns, paving and foundations can be assessed for direct treatment.']
            },
            {
              title: 'Integrated pest management',
              body: ['Monitoring, targeted treatment, hygiene, moisture management and entry prevention work together to reduce recurring activity.']
            }
          ]
        }
      ]
    },
    {
      id: 'process', title: 'Our ant control process – what’s included',
      blocks: [
        {
          type: 'text',
          text: 'From identifying the source of your ant problem to professional treatment and prevention advice, here’s what you can expect from our service.'
        },
        {
          type: 'cards',
          cards: [
            {
              title: 'Detailed property inspection',
              body: ['Inspect kitchens, bathrooms, pantries, outdoor areas and affected parts of your property.']
            },
            {
              title: 'Ant species identification',
              body: ['Identify the likely ant species to understand its feeding habits, nesting behaviour and treatment requirements.']
            },
            { title: 'Locate the source', body: ['Investigate nesting sites, established ant trails, entry points and conditions attracting ants.'] },
            {
              title: 'Customised treatment plan',
              body: ['Select the treatment methods and confirm the areas covered and pricing before work begins.']
            },
            { title: 'Internal ant treatment', body: ['Carry out professional baiting and targeted treatments in affected indoor areas.'] },
            { title: 'External & nest treatment', body: ['Treat accessible nests, external activity and entry points where required.'] },
            {
              title: 'Prevention & aftercare',
              body: ['Provide practical advice on food storage, moisture control, cleaning and reducing future infestations.']
            },
            { title: 'Follow-up support', body: ['Assess whether further monitoring or treatment is required and explain the next steps.'] }
          ],
          numbered: true
        },
        { type: 'text', text: 'Treatment methods and inclusions depend on the infestation and agreed quotation.' },
        {
          type: 'actions',
          links: [{ label: 'Get Your Free Ant Control Quote', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }]
        }
      ]
    },
    {
      id: 'pricing', title: 'Ant control pricing Melbourne',
      blocks: [
        {
          type: 'panel', title: 'Personalised treatment quote',
          body: [
            'Every infestation is different. We provide a quotation based on the work required.',
            [
              'Size and type of property',
              'Ant species and infestation severity',
              'Number of affected rooms or outdoor areas',
              'Location and accessibility of nests',
              'Treatment methods and additional visits required'
            ],
            '*Selected general pest treatments. Your ant treatment price will be confirmed before work begins.'
          ],
          actions: [{ label: 'Get a Free Quote', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }]
        }
      ]
    },
    {
      id: 'commercial', title: 'Ant control for Melbourne businesses',
      blocks: [
        { type: 'text', text: 'Professional ant treatments for restaurants, offices, warehouses and commercial properties' },
        {
          type: 'text',
          text: 'Ant infestations can create hygiene concerns, disrupt daily operations and become an ongoing problem for Melbourne businesses, particularly in premises where food, moisture and suitable nesting conditions are present.'
        },
        {
          type: 'text',
          text: 'At A1 Termite & Pest Control, we provide commercial ant control services tailored to the needs of different business environments. Our technicians inspect affected areas, identify likely entry points and nesting locations, and select appropriate treatment methods based on the ant species, site conditions and operational requirements.'
        },
        { type: 'actions', links: [{ label: 'Discuss your premises', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }] },
        {
          type: 'cards',
          cards: [
            {
              title: 'Restaurants, cafes and food businesses',
              body: [
                'Ant activity around kitchens, food preparation areas, storage rooms and waste disposal areas can create hygiene and food-handling concerns.',
                'We assess ant activity and recommend targeted treatment methods suited to the premises, with attention to food-handling areas, access requirements and appropriate product application.'
              ]
            },
            {
              title: 'Offices, retail stores and warehouses',
              body: [
                'Ants can enter offices, retail premises and warehouses through gaps around doors, walls, plumbing and service penetrations. Activity can also develop around staff kitchens, storage areas and outdoor loading zones.',
                'Our technicians inspect affected areas and provide suitable treatments and practical prevention advice to help reduce recurring infestations.'
              ]
            },
            {
              title: 'Schools, childcare centres and other businesses',
              body: ['We assess ant activity around classrooms, staff areas, kitchens and outdoor spaces, planning treatments around occupancy, access and the requirements of each premises.']
            },
            {
              title: 'Ongoing commercial pest management',
              body: ['For recurring ant activity, we can discuss scheduled inspections, monitoring, targeted treatments and service reporting based on your business needs.']
            },
            {
              title: 'Flexible commercial appointments',
              body: [
                'We understand that pest control work needs to fit around business operations. We offer flexible scheduling, including after-hours and weekend appointments, subject to availability.',
                'Contact our team to discuss your commercial property and request a personalised ant control quote.'
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'preparation', title: 'Before and after your ant treatment',
      blocks: [
        {
          type: 'cards',
          cards: [
            {
              title: 'Preparing for your appointment',
              body: [
                [
                  'Observe trails and tell us where ants appear.',
                  'Avoid further spraying or disturbing suspected nests.',
                  'Seal exposed food and clear clutter from affected surfaces.',
                  'Provide access to affected rooms and outdoor areas.',
                  'Tell us about previous treatments, children, pets, aquariums and sensitive areas.'
                ]
              ]
            },
            {
              title: 'After treatment and follow-up',
              body: [
                [
                  'Follow product-specific cleaning and re-entry instructions.',
                  'Avoid removing bait or applying additional insecticides unless advised.',
                  'Continued foraging may occur while ants collect bait.',
                  'Report persistent or renewed activity.'
                ],
                'Some colonies require monitoring or additional visits. We explain recommended follow-up arrangements before proceeding.'
              ]
            }
          ]
        },
        {
          type: 'panel', title: 'How to keep ants away',
          body: [
            [
              'Store food in sealed containers and clean spills promptly.',
              'Repair leaks, keep bins closed and avoid leaving pet food out unnecessarily.',
              'Manage vegetation touching external walls and seal suitable gaps after assessment.'
            ],
            'Ant activity often increases in Melbourne’s warmer months. Rainfall and dry conditions can also influence movement indoors. Indoor colonies may remain active year-round.'
          ]
        }
      ]
    },
    {
      id: 'species', title: 'Know the ants around your property.',
      blocks: [
        {
          type: 'text',
          text: 'Melbourne is home to several ant species that can become pests around residential and commercial properties. Different species have different nesting habits and feeding preferences, which influence the most suitable treatment approach.'
        },
        {
          type: 'cards',
          cards: [
            {
              title: 'Black house ants',
              body: ['Black house ants are small, dark-coloured ants commonly found around kitchens, pantries, bathrooms and outdoor areas. They are often attracted to sweet foods and can enter through narrow gaps around doors, windows and walls.']
            },
            {
              title: 'Coastal brown ants',
              body: ['Coastal brown ants are small brown ants commonly found in gardens, lawns, soil and beneath paving. They can create small soil mounds around nesting areas and often prefer protein-rich or greasy food sources.']
            },
            {
              title: 'Argentine ants',
              body: ['Argentine ants are small brown ants that can form large, interconnected colonies with multiple queens. They can establish extensive trails through gardens and around buildings, making recurring infestations more challenging to manage.']
            },
            {
              title: 'White-footed house ants',
              body: ['White-footed house ants are dark ants with pale-coloured feet. They can be found around vegetation and moist outdoor environments and may enter buildings in search of food and water.']
            },
            {
              title: 'Singapore ants',
              body: ['Singapore ants are small, yellowish-brown ants that can establish nests in sheltered areas, including building cavities and electrical equipment. Their nesting activity can contribute to electrical faults and equipment damage.']
            },
            {
              title: 'Pharaoh\'s ants',
              body: [
                'Pharaoh\'s ants are very small, yellowish-brown ants that can establish colonies within warm buildings, including wall cavities and other concealed spaces.',
                'Their colonies can contain multiple queens, and unsuitable spraying can cause colonies to fragment and spread. Correct identification and targeted baiting are particularly important when managing this species.'
              ]
            }
          ]
        }
      ]
    },
    {
      title: 'Signs you have an ant infestation',
      blocks: [
        {
          type: 'list',
          items: [
            'Regular trails across kitchen benches or floors',
            'Ants around sinks, taps, pet food or rubbish bins',
            'Ants entering through windows, doors or wall cracks',
            'Small piles of excavated soil around paving',
            'Recurring activity behind cupboards or appliances',
            'Winged ants emerging indoors',
            'Repeated infestations despite household spraying'
          ]
        }
      ]
    },
    {
      title: 'Why DIY ant treatments often fail',
      blocks: [
        {
          type: 'text',
          text: 'Household sprays may kill visible workers without addressing the colony. Missing concealed nests, using products that do not suit the species or interfering with baiting can leave the infestation active. Some species can establish additional nests when disturbed.'
        },
        {
          type: 'text',
          text: 'Ants may also return from neighbouring gardens, multiple nesting sites or newly established colonies. Food, moisture and changing weather can contribute to recurring activity. Contact us if activity persists.'
        },
        { type: 'subheading', text: 'Are they ants or termites?' },
        {
          type: 'text',
          text: 'Ants typically have a narrow waist and bent antennae. Winged ants usually have larger front wings than rear wings. Termites generally have a broader waist, straighter antennae and similarly sized wings. If you discover pale insects in timber, mud-like tubes or discarded wings, avoid disturbing the area and arrange a [termite inspection](/services/termite-inspections).'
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
              question: 'How much does ant control cost in Melbourne?',
              answer: ['Selected general pest treatments start from $180. Dedicated ant treatment prices depend on property size, species, severity and treatment requirements.']
            },
            {
              question: 'How quickly can you attend my property?',
              answer: ['Same-day, weekend and urgent appointments are subject to availability.']
            },
            {
              question: 'Will one ant treatment eliminate the infestation?',
              answer: ['Some infestations can be managed in one visit; others require monitoring or additional treatments.']
            },
            {
              question: 'Are treatments suitable around children and pets?',
              answer: ['Tell us about children, pets and aquariums. We explain product-specific precautions, preparation and re-entry requirements.']
            },
            {
              question: 'Why do I still see ants after gel baiting?',
              answer: ['Ants may continue collecting bait for a period. Avoid disturbing placements or applying additional sprays unless advised.']
            },
            { question: 'Do you treat indoors and outdoors?', answer: ['Yes, according to the infestation and agreed service scope.'] },
            {
              question: 'How long does an ant treatment take?',
              answer: ['Appointment duration depends on property size, access and the work required.']
            },
            {
              question: 'What if ants return after treatment?',
              answer: ['Contact us with details of renewed activity so we can assess recommended follow-up.']
            },
            { question: 'Do you treat restaurants and businesses?', answer: ['Yes. We provide individual treatments and scheduled pest management.'] },
            {
              question: 'Can I combine ant control with other treatments?',
              answer: ['Tell us about other pest problems when requesting a quote. We will explain which services can be combined.']
            }
          ]
        },
        {
          type: 'panel', title: 'Have a question?', body: ['Speak with our team or request your personalised quote.'],
          actions: [{ label: 'Get a free quote', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }]
        }
      ]
    },
    {
      title: 'Professional ant control across Melbourne',
      blocks: [
        {
          type: 'text',
          text: 'We provide residential and commercial ant control throughout metropolitan Melbourne. Choose your suburb to explore local pest control services.'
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
                { label: 'Offices and retail', href: '/services/commercial-office-retail-pest-control' },
                { label: 'Property managers and strata', href: '/services/commercial-property-manager-pest-control' },
                { label: 'Childcare centres', href: '/services/commercial-childcare-pest-control' },
                { label: 'Hotels and accommodation', href: '/services/commercial-hotel-pest-control' },
                { label: 'Warehouses and logistics', href: '/services/commercial-warehouse-pest-control' },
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
    title: 'A clear next step starts here.',
    text: [
      'Pest control from $180. Get a quote for your property.',
      'Tell us where you are seeing ants and what you have tried so far. We will talk you through the next step and arrange a suitable treatment quote for your Melbourne home or business.'
    ],
    small: ['Free personalised quotes · Metropolitan Melbourne', 'Appointments subject to availability.'],
    asideTitle: 'Tell us where ants are appearing.',
    aside: [
      'We’ll discuss your site, explain the next step and confirm your quote before treatment.',
      'Use the short form on this page, or call to talk through the problem.'
    ],
    formTitle: 'Tell us what’s happening.', formText: 'Leave your details and we’ll contact you to discuss your ant problem.',
    formCall: 'Prefer to talk? [Call 0406 161 308](tel:+61406161308)',
    formPrivacy: 'We’ll use your details to respond to this enquiry. Read our [privacy information](/content/privacy-policy).',
    service: 'Ant Control'
  },
  related: [{ label: 'General pest control', href: '/services/general-pest-control' }, { label: 'Termite inspections', href: '/services/termite-inspections' }]
};
