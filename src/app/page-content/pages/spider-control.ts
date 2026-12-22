import { PageContent } from '../page-content.model';

export const page: PageContent = {
  pageNumber: 9, label: 'Spider Control', title: 'Spider Control in Melbourne',
  seoTitle: 'Spider Control Melbourne | A1 Termite & Pest Control',
  metaDescription: 'Spider control in Melbourne for homes and businesses. Species-aware inspection, targeted treatment and practical prevention.',
  hero: {
    lead: 'Manage spiders and recurring webs around your property',
    text: 'Spiders around doors, garages, outdoor furniture or inside rooms can be unsettling. We identify likely species and focus treatment on areas where contact or recurring activity is a concern.',
    price: {
      label: 'Treatment pricing', value: 'Personalised quote',
      note: 'Your quote depends on the pest, property, infestation and agreed treatment scope.'
    },
    points: ['Melbourne property enquiries', 'Clear personalised quotes'], call: 'Call now · 0406 161 308'
  },
  sections: [
    {
      title: 'Why choose A1 for spider control?',
      blocks: [
        {
          type: 'cards',
          cards: [
            { title: 'Licensed Local Technicians', body: ['Professional pest control across Melbourne.'] },
            { title: 'Targeted Spider Treatments', body: ['Focus on affected areas and likely harbourage.'] },
            { title: 'Upfront Pricing', body: ['Scope and price agreed before work.'] },
            { title: 'Prevention & Aftercare', body: ['Advice to reduce webs and recurring activity.'] }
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
      title: 'Manage spiders and recurring webs at the source',
      blocks: [
        { type: 'text', text: '**Spider identification changes what should be done.**' },
        {
          type: 'text',
          text: 'Melbourne properties host different spiders with different habits. Redbacks favour sheltered external corners and outdoor furniture, black house spiders build webs around frames, while huntsmen often wander indoors without establishing the same type of web.'
        },
        {
          type: 'text',
          text: 'Many spiders control other insects and need no treatment. The important questions are which spider you are seeing, whether the location brings people into contact with it and whether habitat management is enough.'
        },
        { type: 'text', text: 'Call [0406 161 308](tel:+61406161308) to discuss your site and confirm an appropriate scope before booking.' }
      ]
    },
    {
      title: 'When Professional Spider Control Can Help',
      blocks: [
        {
          type: 'cards',
          cards: [
            {
              title: 'High-contact areas',
              body: ['Webs near play equipment, handles, furniture and entrances increase the chance of accidental contact.']
            },
            {
              title: 'Potential bite risk',
              body: ['Some species, including redbacks, warrant particular caution. Avoid handling unfamiliar spiders.']
            },
            { title: 'Recurring webs', body: ['Sheltered locations and insect prey can attract web-building spiders back to the same areas.'] },
            { title: 'Different species', body: ['Wandering spiders and web-building spiders require different management approaches.'] }
          ]
        },
        { type: 'actions', links: [{ label: 'Get a Free Quote', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }] }
      ]
    },
    {
      id: 'methods', title: 'Our Professional Spider Treatment Methods',
      blocks: [
        {
          type: 'cards',
          cards: [
            {
              title: 'Species and habitat inspection',
              body: ['Assess webs, sightings, likely harbourage and contact areas before recommending treatment.']
            },
            {
              title: 'Targeted residual treatments',
              body: ['Where appropriate, use registered products on suitable surfaces and sheltered areas in line with product directions.']
            },
            {
              title: 'Web and harbourage management',
              body: ['Advise on removing webs and reducing clutter or shelter once the treatment plan allows it.']
            },
            {
              title: 'Outdoor entry and prey management',
              body: ['Review access points, outdoor lighting and conditions that attract insects and spiders.']
            }
          ]
        }
      ]
    },
    {
      id: 'process', title: 'Spider Control Process – What’s Included',
      blocks: [
        { type: 'text', text: 'A blanket spray is not always suitable, particularly for ground-dwelling spiders.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'Identify and assess contact risk',
              body: ['Check the likely species and whether the spider is in a frequently touched area.'],
              more: {
                label: 'What this involves',
                text: ['The technician should distinguish potentially harmful species from beneficial, low-risk outdoor spiders.']
              }
            },
            {
              title: 'Inspect webs, prey and harbourage',
              body: ['Look around shaded eaves, outdoor furniture, window surrounds, sheds and lights.'],
              more: { label: 'What this involves', text: ['Where prey insects gather, web-building spiders may return even after webs are removed.'] }
            },
            {
              title: 'Discuss suitable targeted control',
              body: ['Consider web removal, gap sealing and product-label-permitted treatment only where warranted.'],
              more: {
                label: 'What this involves',
                text: ['Victorian Health cautions that spraying some ground-dwelling spiders can make them more active.']
              }
            },
            {
              title: 'Explain practical prevention', body: ['Review screens, clutter, outdoor lighting and storage habits.'],
              more: {
                label: 'What this involves',
                text: ['No responsible service should promise spiders can never return to a property surrounded by gardens.']
              }
            }
          ],
          numbered: true
        }
      ]
    },
    {
      id: 'pricing', title: 'Spider Control Pricing Melbourne',
      blocks: [
        {
          type: 'panel', title: 'Personalised service quote',
          body: [
            'Tell us where spiders or recurring webs are appearing. We will discuss the affected areas and provide a quote for the proposed service.',
            [
              'Property size and layout',
              'Spider activity and high-contact areas',
              'Indoor and outdoor treatment scope',
              'Access to sheds and exterior areas'
            ],
            'Pricing depends on the areas affected, likely species, property access and treatment scope.',
            '**What will the quote include?** We explain the proposed work, total amount payable, whether GST applies and any preparation requirements.',
            '**What about follow-up?** Any recommended follow-up and its cost will be explained in your proposed quote.',
            '**Service scope** Any recommended follow-up depends on the site and activity; it will be explained before booking.',
            'Your price depends on the property, infestation and treatment required and is confirmed before booking.'
          ],
          actions: [{ label: 'Get a Free Quote', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }]
        }
      ]
    },
    {
      blocks: [
        {
          type: 'panel', tone: 'dark', title: 'Need help with spiders?',
          body: ['Discuss your property and request a personalised quote.'],
          actions: [{ label: 'Call 0406 161 308', href: 'tel:+61406161308' }, { label: 'Get a free quote', href: '#quote' }]
        }
      ]
    },
    {
      id: 'commercial', title: 'Spider control for Melbourne businesses',
      blocks: [
        { type: 'text', text: 'Targeted spider management for offices, warehouses, retail and commercial premises' },
        {
          type: 'text',
          text: 'Recurring webs and spider activity around entrances, sheltered outdoor areas or stored equipment may create concerns for staff and customers. The appropriate response depends on species and contact risk.'
        },
        {
          type: 'text',
          text: 'We can discuss inspection and targeted treatment around affected areas, with practical advice for reducing recurring activity.'
        },
        { type: 'actions', links: [{ label: 'Discuss your premises', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }] },
        {
          type: 'cards',
          cards: [
            { title: 'Restaurants, cafes and outdoor venues', body: ['Assess recurring webs and activity around entrances and outdoor seating.'] },
            { title: 'Offices, retail stores and warehouses', body: ['Inspect loading doors, storage, sheltered corners and external lighting.'] },
            {
              title: 'Schools and childcare centres',
              body: ['Prioritise areas where children may come into contact with spiders and plan work around occupancy.']
            },
            { title: 'Ongoing commercial pest management', body: ['Discuss monitoring, web management and targeted treatment where appropriate.'] },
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
      id: 'preparation', title: 'Before managing spider hotspots.',
      blocks: [
        { type: 'text', text: 'Keep clear of suspected hazardous spiders and provide safe access to the areas identified for treatment.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'Before the visit',
              body: [
                [
                  'Point out areas where spiders or webs recur.',
                  'Avoid reaching into dark, undisturbed spaces without checking.',
                  'Move accessible stored items only as advised.',
                  'Tell us about pets and sensitive outdoor areas.'
                ]
              ]
            },
            {
              title: 'After the visit',
              body: [
                [
                  'Follow product-specific access and cleaning instructions.',
                  'Remove clutter and keep storage organised.',
                  'Manage insects attracted to external lights.',
                  'Monitor areas where webs reform.'
                ]
              ]
            }
          ]
        },
        {
          type: 'panel', title: 'Make outdoor areas less attractive to spiders.',
          body: [
            [
              '**Reduce sheltered clutter:** Reduce clutter around sheds and garages.',
              '**Check outdoor furniture:** Seal suitable gaps around doors and windows.',
              '**Maintain screens and door gaps:** Maintain outdoor lights and insect screens.',
              '**Manage insect attractants:** Wear gloves when handling stored outdoor items.'
            ]
          ]
        }
      ]
    },
    {
      id: 'species', title: 'Know the spiders around your property',
      blocks: [
        { type: 'text', text: 'Photographs taken from a safe distance can help; never handle an unknown spider to identify it.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'Redback spiders',
              body: ['Often in sheds, garages, under furniture and irregular sheltered webs. Extra care is sensible around toys and seating.']
            },
            { title: 'Black house spiders', body: ['Usually build messy webs around window frames, eaves and brickwork gaps.'] },
            {
              title: 'White-tailed spiders',
              body: ['Wandering hunters that may be encountered in clothing, shoes, bathrooms and laundries rather than a capture web.']
            },
            {
              title: 'Huntsman spiders',
              body: ['Large, fast spiders sometimes seen indoors. Their size alone is not a reason to assume a dangerous infestation.']
            }
          ]
        }
      ]
    },
    {
      title: 'A sensible response to different spider sightings.',
      blocks: [
        { type: 'text', text: 'Not every spider needs a broad external spray. Start with the species, location and likelihood of contact.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'Redbacks near play equipment',
              body: ['Redbacks may shelter beneath outdoor furniture, toys and rarely moved objects. The immediate priority is preventing accidental contact. The site can then be assessed for appropriate targeted management; avoid putting hands into webs or moving suspect items without precautions.']
            },
            {
              title: 'Webs that return around window frames',
              body: ['Repeated black house spider webs may occur where the frame provides shelter and insects are attracted to nearby lights. Removing webs, keeping insect screens intact and reviewing lighting may reduce recurring activity. Chemical treatment, if appropriate, should be selected for those surfaces and the species.']
            },
            {
              title: 'A large huntsman inside',
              body: ['Huntsman spiders commonly wander and do not typically signal a colony of web-building spiders throughout the house. A species check and sensible exclusion may be more appropriate than assuming every room requires treatment. Where someone has a severe fear or contact concern, discuss a property-specific approach.']
            },
            {
              title: 'White-tailed spider in a bedroom',
              body: ['White-tailed spiders may wander into clothing, towels and shoes. Reduce floor clutter, check items before wearing and maintain door and window seals. If a spider bite is suspected, seek medical advice based on symptoms rather than relying on internet myths about inevitable severe tissue damage.']
            }
          ]
        }
      ]
    },
    {
      title: 'What your spider sighting may mean.',
      blocks: [
        { type: 'text', text: 'Note recurring webs and sightings around sheltered areas without handling spiders.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'Tangled webs in a shed',
              body: ['A sheltered irregular web may require checking for a redback before handling stored objects.']
            },
            { title: 'Webs at window frames', body: ['Black house spiders can return where there is shelter and regular insect prey.'] },
            { title: 'Large wandering spiders', body: ['A huntsman indoors does not mean there is a web-building infestation.'] },
            {
              title: 'Spider in clothing',
              body: ['White-tailed spiders sometimes shelter in items left on floors; avoid handling unknown specimens.']
            }
          ]
        }
      ]
    },
    {
      title: 'Why DIY spider treatments may not be enough',
      blocks: [
        {
          type: 'text',
          text: 'Removing webs alone does not necessarily reduce conditions that attract spiders. Species, sheltered areas, prey insects and contact risk influence appropriate treatment.'
        },
        { type: 'subheading', text: 'Spider control without exaggerated promises.' },
        { type: 'text', text: 'A targeted spider service considers the species, contact risk and recurring activity around the property.' },
        { type: 'text', text: 'Contact us to discuss an appropriate plan and the proposed scope for your property.' },
        {
          type: 'cards',
          cards: [
            { title: 'Species awareness', body: ['Redbacks, white-tailed spiders and huntsmen are not managed identically.'] },
            { title: 'High-contact zones first', body: ['Focus on sheds, outdoor seating, play areas and entrances.'] },
            { title: 'Habitat management', body: ['Stored objects, screen gaps and prey insects contribute to recurring sightings.'] },
            { title: 'Bite safety guidance', body: ['Pest management is not medical care; serious suspected bites need medical assessment.'] }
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
              question: 'How much does spider control cost in Melbourne?',
              answer: ['Your price depends on the property, infestation and treatment required and is confirmed before booking. Pricing depends on the areas affected, likely species, property access and treatment scope. We confirm the scope and price before booking.']
            },
            {
              question: 'Do all spiders need treatment?',
              answer: ['No. Many spiders are harmless and useful. A professional response should account for the species and location.']
            },
            {
              question: 'What if I find a redback near my children’s toys?',
              answer: ['Keep people away from the area and seek identification and targeted advice.']
            },
            {
              question: 'Are white-tailed spider bites always serious?',
              answer: ['No. Sensational claims about inevitable tissue damage are not supported by the available evidence. Seek medical advice if symptoms worsen.']
            },
            {
              question: 'Will spraying stop spiders for 12 months?',
              answer: ['It cannot guarantee that new spiders will not arrive. Results depend on species, weather and habitat.']
            },
            {
              question: 'Why do webs return under eaves?',
              answer: ['Shelter and prey insects remain. Screens, cleaning and site-specific measures can help.']
            },
            {
              question: 'What if someone has been bitten?',
              answer: ['Follow current Victorian spider-bite first-aid guidance and seek urgent medical help for serious symptoms.']
            }
          ]
        },
        {
          type: 'panel', title: 'Have a question?', body: ['Speak with our team or request your personalised quote.'],
          actions: [{ label: 'Get a free quote', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }]
        },
        {
          type: 'text',
          text: 'Technical reference: [official Australian or Victorian guidance](https://www.health.vic.gov.au/environmental-health/spiders-pest-control).'
        }
      ]
    },
    {
      title: 'Professional spider control across Melbourne',
      blocks: [
        {
          type: 'text',
          text: 'We provide residential and commercial spider control throughout metropolitan Melbourne. Choose your suburb to explore local pest control services.'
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
                { label: 'Childcare centres', href: '/services/commercial-childcare-pest-control' },
                { label: 'Schools and education', href: '/services/commercial-school-pest-control' },
                { label: 'Property managers and strata', href: '/services/commercial-property-manager-pest-control' },
                { label: 'Restaurants and cafes', href: '/services/commercial-restaurant-pest-control' },
                { label: 'Offices and retail', href: '/services/commercial-office-retail-pest-control' },
                { label: 'Hotels and accommodation', href: '/services/commercial-hotel-pest-control' },
                { label: 'Warehouses and logistics', href: '/services/commercial-warehouse-pest-control' },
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
    title: 'Request a Spider Control Quote',
    text: ['Tell us which areas are affected, whether spiders are indoors or outdoors and where webs keep returning.'],
    small: ['Personalised quotes · Metropolitan Melbourne', 'Appointments and service scope subject to confirmation.'],
    asideTitle: 'Tell us about your pest problem.',
    aside: [
      'We will discuss your site, explain the next step and confirm the proposed quote before any work.',
      'Use the form on this page or call us directly.'
    ],
    formTitle: 'Request your pest control quote.', formText: 'Leave your details and we’ll contact you to discuss your enquiry.',
    formCall: 'Prefer to talk? [Call 0406 161 308](tel:+61406161308)',
    formPrivacy: 'We use your details to respond to your enquiry. Read our [privacy information](/content/privacy-policy).',
    service: 'Spider Control'
  },
  related: [
    { label: 'General pest control', href: '/services/general-pest-control' },
    { label: 'Residential pest control', href: '/services/residential-pest-control' }
  ]
};
