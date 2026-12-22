import { PageContent } from '../page-content.model';

export const page: PageContent = {
  pageNumber: 10, label: 'Bed Bug Treatment', title: 'Bed Bug Treatment in Melbourne',
  seoTitle: 'Bed Bug Treatment Melbourne | A1 Termite & Pest Control',
  metaDescription: 'Bed bug inspections and treatment for Melbourne homes and accommodation. Clear preparation advice, targeted control and follow-up planning.',
  hero: {
    lead: 'Stop bed bugs spreading beyond the bedroom',
    text: 'Bed bugs hide in seams, furniture joints and nearby cracks. We inspect sleeping areas, plan targeted treatment and explain preparation and follow-up before you book.',
    price: {
      label: 'Treatment pricing', value: 'Personalised quote',
      note: 'Your quote depends on the pest, property, infestation and agreed treatment scope.'
    },
    points: ['Residential & accommodation enquiries', 'Individual treatment plans'], call: 'Call now · 0406 161 308'
  },
  sections: [
    {
      title: 'Why choose A1 for bed bug control?',
      blocks: [
        {
          type: 'cards',
          cards: [
            { title: 'Licensed Local Technicians', body: ['Professional pest control across Melbourne.'] },
            { title: 'Detailed Bed Bug Inspection', body: ['Check likely hiding areas and plan treatment.'] },
            { title: 'Upfront Pricing', body: ['Scope and price agreed before work.'] },
            { title: 'Preparation & Follow-up', body: ['Guidance on preparation and any recommended visits.'] }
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
      title: 'Get rid of bed bugs at the source',
      blocks: [
        { type: 'text', text: '**Bed bug control starts with identification**' },
        {
          type: 'text',
          text: 'Bed bugs are small, flat insects that hide close to places where people sleep or rest. They can travel between properties in luggage, clothing and furniture, and may be present even in very clean rooms.'
        },
        {
          type: 'text',
          text: 'Because eggs and concealed insects can survive an initial treatment, bed bug management often needs preparation, a targeted plan and follow-up monitoring.'
        }
      ]
    },
    {
      title: 'Why Bed Bug Treatment Should Not Wait',
      blocks: [
        {
          type: 'cards',
          cards: [
            {
              title: 'Disrupted sleep',
              body: ['Recurring bites or the worry of an infestation can disrupt rest; bites alone do not prove bed bugs.']
            },
            { title: 'Hidden breeding sites', body: ['Eggs and insects can remain concealed in bed frames, upholstery and other sheltered gaps.'] },
            { title: 'Spread between rooms', body: ['Moving affected furniture or belongings can introduce insects into other sleeping areas.'] }
          ],
          columns: 3
        },
        { type: 'actions', links: [{ label: 'Get a Free Quote', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }] }
      ]
    },
    {
      id: 'methods', title: 'Our Bed Bug Treatment Methods',
      blocks: [
        {
          type: 'cards',
          cards: [
            {
              title: 'Detailed harbourage inspection',
              body: ['Examine mattress seams, bed frames, headboards and nearby furniture to establish the extent of activity.']
            },
            {
              title: 'Targeted professional treatments',
              body: ['Use registered products and treatment methods suited to affected surfaces and the confirmed infestation.']
            },
            {
              title: 'Physical and preparation measures',
              body: ['Discuss laundering or other appropriate handling of affected belongings to complement treatment and avoid spreading insects.']
            },
            {
              title: 'Follow-up and monitoring',
              body: ['Review remaining evidence and plan further visits when eggs or hidden insects may sustain an infestation.']
            }
          ]
        }
      ]
    },
    {
      id: 'process', title: 'Bed Bug Treatment Process – What’s Included',
      blocks: [
        {
          type: 'text',
          text: 'Our approach combines inspection, practical preparation, appropriate treatment and follow-up advice. The exact plan depends on the evidence found.'
        },
        {
          type: 'cards',
          cards: [
            {
              title: 'Inspection and confirmation',
              body: ['Our technician checks sleeping areas and likely hiding places, looking for live bed bugs, eggs, cast skins and characteristic spotting. Bites alone cannot confirm an infestation.'],
              more: {
                label: 'More about this step',
                text: ['We focus on mattress seams, bed frames, headboards, bedside furniture, skirting boards and nearby rooms. The inspection helps determine whether bed bugs are present and how widely activity may have spread.']
              }
            },
            {
              title: 'Preparation and containment',
              body: ['We explain how to handle bedding, clothing and belongings so treatment can reach hiding places without spreading bed bugs to other rooms.'],
              more: {
                label: 'More about this step',
                text: ['Preparation may include bagging items before moving them, hot laundering where fabrics allow, careful vacuuming and clearing access to bed frames and wall edges. Do not move untreated furniture into other rooms.']
              }
            },
            {
              title: 'Targeted treatment',
              body: ['Where appropriate, our technician recommends a combination of physical measures and registered bed bug products applied to suitable harbourage areas.'],
              more: {
                label: 'More about this step',
                text: ['Treatment may involve targeted applications to permitted cracks and crevices, alongside vacuuming, laundering or professional steam measures where suitable. Product selection and treated surfaces depend on the site assessment and label directions. Bedding and sleeping surfaces are not automatically suitable for pesticide application.']
              }
            },
            {
              title: 'Follow-up and monitoring',
              body: ['Bed bug eggs can survive an initial treatment. We explain the monitoring period and whether a follow-up inspection or additional treatment is recommended.'],
              more: {
                label: 'More about this step',
                text: ['Record any confirmed sightings and follow the cleaning and re-entry instructions. A follow-up inspection is important because eggs may hatch after the first visit. Additional work and associated charges are discussed before booking.']
              }
            }
          ],
          numbered: true
        }
      ]
    },
    {
      id: 'pricing', title: 'Bed Bug Treatment Pricing Melbourne',
      blocks: [
        {
          type: 'panel', title: 'Personalised service quote',
          body: [
            'Tell us which rooms are affected and what evidence you have found. We will explain the proposed treatment and follow-up before booking.',
            ['Affected rooms and furniture', 'Extent of the infestation', 'Access and preparation requirements', 'Number of recommended visits'],
            'Pricing depends on affected rooms, furniture, infestation extent and the visits recommended.',
            '**What does my quote cover?** We\'ll explain the inspection or treatment scope, total amount payable and whether GST applies.',
            '**Will I need another visit?** Follow-up inspection is important with bed bugs. We\'ll explain any additional work and charges before booking.',
            '**Accommodation properties** Hotels, rentals and managed accommodation are quoted according to affected rooms and operational requirements.',
            'Your price depends on the property, infestation and treatment required and is confirmed before booking.'
          ],
          actions: [{ label: 'Get a Free Quote', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }]
        }
      ]
    },
    {
      blocks: [
        {
          type: 'panel', tone: 'dark', title: 'Not sure if it\'s bed bugs?',
          body: ['Tell us what you\'ve found and ask about an inspection.'],
          actions: [{ label: 'Call 0406 161 308', href: 'tel:+61406161308' }, { label: 'Get a free quote', href: '#quote' }]
        }
      ]
    },
    {
      id: 'commercial', title: 'Bed bug control for Melbourne businesses',
      blocks: [
        { type: 'text', text: 'Inspection and treatment planning for hotels, accommodation providers and managed properties' },
        {
          type: 'text',
          text: 'Bed bugs can disrupt room availability, guest comfort and daily operations. Early identification and coordinated access are particularly important when multiple rooms may be affected.'
        },
        {
          type: 'text',
          text: 'Tell us about affected rooms, previous treatments and occupancy arrangements. We can discuss inspection scope, preparation, treatment options and follow-up.'
        },
        { type: 'actions', links: [{ label: 'Discuss your premises', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }] },
        {
          type: 'cards',
          cards: [
            {
              title: 'Hotels and short-stay accommodation',
              body: ['Assess affected rooms and adjoining spaces where appropriate. Coordinate access around guest occupancy.']
            },
            { title: 'Rental and managed properties', body: ['Arrange access, preparation and communication with property managers and occupants.'] },
            {
              title: 'Hostels and shared accommodation',
              body: ['Consider shared sleeping areas and movement of belongings when planning an inspection.']
            },
            {
              title: 'Follow-up and documentation',
              body: ['Discuss monitoring, recommended return visits and service documentation before booking.']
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
      id: 'preparation', title: 'Prepare carefully. Avoid spreading activity.',
      blocks: [
        {
          type: 'text',
          text: 'Preparation is important, but moving untreated belongings can spread bed bugs. Follow the instructions provided for your property.'
        },
        {
          type: 'cards',
          cards: [
            {
              title: 'Before treatment',
              body: [
                [
                  'Record where you have seen insects or dark spotting; photographs can help with identification.',
                  'Do not move untreated mattresses, bedding or furniture into other rooms.',
                  'Follow instructions for sealing and laundering affected clothing and linen; use hot settings only when the care label permits.',
                  'Provide access to beds, furniture edges and nearby skirting boards as advised.'
                ]
              ]
            },
            {
              title: 'After treatment',
              body: [
                [
                  'Follow all ventilation, access and re-entry directions provided by your technician.',
                  'Avoid cleaning treated cracks or other designated surfaces until advised.',
                  'Monitor for live insects and note dates and locations of any sightings.',
                  'Keep any recommended follow-up inspection, even if bites or visible activity decrease.'
                ]
              ]
            }
          ]
        },
        {
          type: 'panel', title: 'Reduce the risk of bringing them home.',
          body: [
            [
              '**Check luggage after travel:** Luggage and belongings can carry bed bugs after staying in an affected room. Inspect luggage and clothing, and launder suitable items before putting them away.',
              '**Inspect second-hand furniture:** Used beds, lounges and bedroom furniture can harbour hidden insects. Inspect seams, joins and crevices carefully before bringing items inside.',
              '**Keep affected belongings contained:** Moving untreated belongings can transfer insects into previously unaffected rooms. Keep suspect items contained and ask for advice before relocating furniture.',
              '**Report activity early:** Small infestations may be difficult to notice until activity increases. Check mattress seams and bed frames if you see physical evidence, and seek identification early.'
            ]
          ]
        }
      ]
    },
    {
      id: 'species', title: 'Know the signs and habits of bed bugs',
      blocks: [
        {
          type: 'text',
          text: 'Bed bug activity can affect sleep, comfort and the use of bedrooms or accommodation. Early identification can reduce the risk of an infestation spreading.'
        },
        {
          type: 'cards',
          cards: [
            {
              title: 'Interrupted sleep and irritation',
              body: ['Bed bug bites may cause itchy skin reactions, although some people have no visible reaction at all.']
            },
            {
              title: 'Hidden harbourage',
              body: ['Bed bugs can hide in narrow seams, furniture joints, skirting boards and wall cracks, making them difficult to find.']
            },
            {
              title: 'Spread through belongings',
              body: ['Luggage, second-hand furniture and movement of untreated items can transfer bed bugs between rooms and properties.']
            },
            {
              title: 'Complex follow-up',
              body: ['Eggs may hatch after initial treatment. Monitoring and additional work may be needed to control the full infestation.']
            }
          ]
        }
      ]
    },
    {
      title: 'What to look for around the bedroom.',
      blocks: [
        {
          type: 'text',
          text: 'Several signs can suggest bed bugs, but identification should be based on the insects or other reliable physical evidence.'
        },
        {
          type: 'cards',
          cards: [
            {
              title: 'Live bed bugs',
              body: ['Small, flat, oval insects may be visible along mattress piping, bed-frame joints and sheltered furniture edges.']
            },
            { title: 'Dark spotting', body: ['Tiny dark or rusty marks may appear on sheets, mattresses, bed frames and nearby walls.'] },
            { title: 'Eggs and cast skins', body: ['Pale eggs and shed skins can be found around concealed harbourage areas.'] },
            {
              title: 'Bite marks',
              body: ['Itchy marks may occur, but bites alone cannot confirm bed bugs; other insects and skin conditions can look similar.']
            }
          ]
        }
      ]
    },
    {
      title: 'Why DIY bed bug treatments often fail',
      blocks: [
        {
          type: 'text',
          text: 'Surface sprays may miss hidden insects and eggs. Moving untreated belongings can spread the infestation. A planned treatment and follow-up assessment can address these problems.'
        },
        { type: 'subheading', text: 'Why speak with A1 about bed bugs?' },
        { type: 'text', text: 'Clear assessment, a proposed treatment scope and practical advice for managing a difficult infestation.' },
        { type: 'text', text: 'Contact us to discuss an appropriate plan and the proposed scope for your property.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'Evidence-led inspection',
              body: ['Our technician checks likely harbourage areas and looks for physical signs before recommending a treatment plan.']
            },
            { title: 'Clear treatment quote', body: ['Understand the proposed work, property preparation and any likely follow-up before booking.'] },
            { title: 'Practical preparation advice', body: ['Learn how to handle affected belongings and avoid unintentionally spreading bed bugs.'] },
            { title: 'Realistic expectations', body: ['We explain why eggs and hidden activity can require monitoring and further treatment.'] }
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
              question: 'How much does bed bug treatment cost in Melbourne?',
              answer: ['Your price depends on the property, infestation and treatment required and is confirmed before booking. Pricing depends on the number of affected rooms, infestation extent, access and the treatment and follow-up required. We provide a personalised quote and explain any additional visit charges before booking.']
            },
            {
              question: 'How can I tell whether I have bed bugs?',
              answer: ['Look for live insects, tiny eggs, shed skins and dark spotting near mattress seams, bed frames and surrounding furniture. Skin bites alone are not enough to identify bed bugs. A technician can inspect the affected areas.']
            },
            {
              question: 'Can bed bugs be removed in one treatment?',
              answer: ['Not always. Eggs and concealed harbourage can make bed bugs difficult to control. Follow-up inspections and repeat treatments may be necessary; we will explain the proposed plan for your property.']
            },
            {
              question: 'Do I need to throw away my mattress?',
              answer: ['Usually not as a first step. Disposal can spread bed bugs if items are moved without containment. Ask the technician before discarding or relocating beds and furniture.']
            },
            {
              question: 'Should I wash all my bedding before treatment?',
              answer: ['We will give you preparation instructions. For affected washable items, hot laundering and tumble drying may help when the fabric care label allows. Seal items before carrying them through the property to reduce the risk of spreading insects.']
            },
            {
              question: 'Are bed bugs caused by poor hygiene?',
              answer: ['No. Bed bugs can be introduced through travel, luggage, visitors and second-hand furniture. They can affect clean homes as well as hotels and shared accommodation.']
            },
            {
              question: 'Is it safe for children and pets to return after treatment?',
              answer: ['Re-entry requirements depend on the products and areas treated. Tell us about children, pets, pregnancy, aquariums and sensitivities before treatment. Follow the technician\'s product-specific instructions for ventilation and re-entry.']
            },
            {
              question: 'Can I vacuum or clean after treatment?',
              answer: ['Follow the technician\'s instructions. Some areas may be cleaned normally while cleaning treated harbourage too soon can interfere with residual products. Ask which surfaces to avoid and for how long.']
            },
            {
              question: 'Do you treat hotels, rentals and accommodation?',
              answer: ['Contact us to discuss the site. Bed bugs can affect bedrooms and adjacent spaces in residential and managed accommodation, so the inspection scope and scheduling should reflect the property.']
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
      title: 'Professional bed bug treatment across Melbourne',
      blocks: [
        {
          type: 'text',
          text: 'We provide residential and commercial bed bug treatment throughout metropolitan Melbourne. Choose your suburb to explore local pest control services.'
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
                { label: 'Hotels and accommodation', href: '/services/commercial-hotel-pest-control' },
                { label: 'Property managers and strata', href: '/services/commercial-property-manager-pest-control' },
                { label: 'Restaurants and cafes', href: '/services/commercial-restaurant-pest-control' },
                { label: 'Childcare centres', href: '/services/commercial-childcare-pest-control' },
                { label: 'Offices and retail', href: '/services/commercial-office-retail-pest-control' },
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
    title: 'Request a Bed Bug Treatment Quote',
    text: [
      'Tell us which rooms are affected, whether you have found insects or spotting, and whether the property is occupied or used for guests.',
      'Tell us what you\'ve noticed, which rooms are affected and whether you\'ve found any insects or spotting. We\'ll discuss the next step and a suitable quote.'
    ],
    small: ['Personalised quotes · Metropolitan Melbourne', 'Appointments subject to availability.'],
    asideTitle: 'Tell us about your pest problem.',
    aside: [
      'We\'ll discuss the affected rooms, explain the next step and confirm your quote before treatment.',
      'Use the form on this page, or call to talk through the concern.'
    ],
    formTitle: 'Tell us what you\'ve noticed.',
    formText: 'Leave your details and we\'ll contact you to discuss the suspected bed bug activity.',
    formCall: 'Prefer to talk? [Call 0406 161 308](tel:+61406161308)',
    formPrivacy: 'We\'ll use your details to respond to this enquiry. Read our [privacy information](/content/privacy-policy).',
    service: 'Bed Bug Treatment'
  },
  related: [
    { label: 'Residential pest control', href: '/services/residential-pest-control' },
    { label: 'Commercial pest control', href: '/services/commercial-pest-control' },
    { label: 'Contact', href: '/contact' }
  ]
};
