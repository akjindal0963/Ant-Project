import { PageContent } from '../page-content.model';

export const page: PageContent = {
  pageNumber: 11, label: 'Flea & Tick Control', title: 'Flea & Tick Control in Melbourne',
  seoTitle: 'Flea & Tick Control Melbourne | A1 Termite & Pest Control',
  metaDescription: 'Flea and tick control enquiries in Melbourne. Environmental flea treatments, pest identification and preparation advice for homes.',
  hero: {
    lead: 'Address fleas in your home and assess tick concerns',
    text: 'Recurring fleas around pet bedding, carpets or furniture can be difficult to manage without addressing the environment. We identify the pest and discuss the right property treatment alongside veterinary care where needed.',
    price: {
      label: 'Treatment pricing', value: 'Personalised quote',
      note: 'Your quote depends on the pest, property, infestation and agreed treatment scope.'
    },
    points: ['Melbourne property enquiries', 'Clear personalised quotes'], call: 'Call now · 0406 161 308'
  },
  sections: [
    {
      title: 'Why choose A1 for flea and tick control?',
      blocks: [
        {
          type: 'cards',
          cards: [
            { title: 'Licensed Local Technicians', body: ['Professional pest control across Melbourne.'] },
            { title: 'Targeted Property Treatments', body: ['Assess affected indoor and outdoor areas.'] },
            { title: 'Upfront Pricing', body: ['Scope and price agreed before work.'] },
            { title: 'Preparation & Follow-up', body: ['Advice on household preparation and next steps.'] }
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
      title: 'Address fleas and ticks at the source',
      blocks: [
        { type: 'text', text: '**Fleas and ticks need different advice.**' },
        {
          type: 'text',
          text: 'The cat flea is a common household flea pest. Eggs, larvae and pupae can persist in carpets, floor gaps and pet bedding, which is why adults may reappear even after a treatment seems to have reduced activity.'
        },
        {
          type: 'text',
          text: 'Ticks attach to people or animals and may be acquired outdoors; they are not managed simply by treating an entire bedroom as though it has fleas. Pet treatment requires veterinary advice, and attached ticks need Australian-specific first aid.'
        },
        { type: 'text', text: 'Discuss your specific property, access and treatment requirements before booking any work.' }
      ]
    },
    {
      title: 'Why Flea and Tick Problems Need Attention',
      blocks: [
        {
          type: 'cards',
          cards: [
            { title: 'Recurring flea activity', body: ['Immature flea stages may remain in carpets and pet resting areas after adults are removed.'] },
            {
              title: 'Bites and irritation',
              body: ['Fleas can bite people and pets; identification is important because bites alone are not diagnostic.']
            },
            { title: 'Reintroduction', body: ['Untreated animal hosts or exposure outdoors can bring pests back into the property.'] },
            {
              title: 'Different tick risks',
              body: ['Ticks require a separate assessment of exposure and species; medical or veterinary advice may be needed.']
            }
          ]
        },
        { type: 'actions', links: [{ label: 'Get a Free Quote', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }] }
      ]
    },
    {
      id: 'methods', title: 'Our Flea and Tick Management Methods',
      blocks: [
        {
          type: 'cards',
          cards: [
            {
              title: 'Flea source inspection',
              body: ['Check pet resting areas, carpets, furniture and reported activity to identify environmental hotspots.']
            },
            {
              title: 'Environmental flea treatment',
              body: ['Choose registered treatments suited to the affected areas and flea life cycle, with preparation requirements explained.']
            },
            {
              title: 'Veterinary coordination',
              body: ['Property treatment does not replace appropriate flea or tick care for pets; discuss animal treatment with a veterinarian.']
            },
            {
              title: 'Tick assessment',
              body: ['Assess whether outdoor habitat or animal exposure is involved and confirm the appropriate environmental service before booking.']
            },
            { title: 'Follow-up advice', body: ['Explain why fleas can continue emerging for a period and when further assessment is needed.'] }
          ]
        }
      ]
    },
    {
      id: 'process', title: 'Flea & Tick Control Process – What’s Included',
      blocks: [
        { type: 'text', text: 'Environmental flea treatment cannot replace appropriate veterinary parasite care.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'Identify fleas or ticks',
              body: ['Inspect the reported location, likely pet resting areas and any collected insects.'],
              more: { label: 'What this involves', text: ['Bites alone are not reliable evidence of the species causing them.'] }
            },
            {
              title: 'Coordinate veterinary care',
              body: ['For fleas, pet prevention and treatment should be discussed with a veterinarian.'],
              more: { label: 'What this involves', text: ['A property treatment may fail when an untreated pet repeatedly reintroduces adult fleas.'] }
            },
            {
              title: 'Target suitable environmental areas',
              body: ['Consider vacuuming, washing pet bedding and registered environmental flea products for appropriate floors, edges and resting zones.'],
              more: {
                label: 'What this involves',
                text: ['Product suitability for carpets, upholstery, children, aquariums and pets must be assessed before application.']
              }
            },
            {
              title: 'Explain emergence and follow-up',
              body: ['Some flea pupae survive initial measures and adults emerge days later.'],
              more: {
                label: 'What this involves',
                text: ['Follow instructions on vacuuming, re-entry and monitoring. Outdoor or rodent-associated flea sources may require a different approach.']
              }
            }
          ],
          numbered: true
        }
      ]
    },
    {
      id: 'pricing', title: 'Flea & Tick Control Pricing Melbourne',
      blocks: [
        {
          type: 'panel', title: 'Personalised service quote',
          body: [
            'Tell us where fleas or ticks have been found, whether pets are present and which areas are affected. We will explain the property treatment scope.',
            [
              'Pest identification',
              'Size of affected indoor or outdoor areas',
              'Animal-related and access considerations',
              'Follow-up treatment needs'
            ],
            'Pricing depends on the pest identified, affected indoor or outdoor areas and recommended follow-up.',
            '**What will the quote include?** We explain the proposed work, total amount payable, whether GST applies and any preparation requirements.',
            '**What about follow-up?** Any recommended follow-up and its cost will be explained in your proposed quote.',
            '**Service scope** Any return visit depends on the pest, activity and proposed treatment; we will explain the plan before booking.',
            'Your price depends on the property, infestation and treatment required and is confirmed before booking.'
          ],
          actions: [{ label: 'Get a Free Quote', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }]
        }
      ]
    },
    {
      blocks: [
        {
          type: 'panel', tone: 'dark', title: 'Need help with fleas and ticks?',
          body: ['Discuss your property and request a personalised quote.'],
          actions: [{ label: 'Call 0406 161 308', href: 'tel:+61406161308' }, { label: 'Get a free quote', href: '#quote' }]
        }
      ]
    },
    {
      id: 'commercial', title: 'Flea and tick control for Melbourne businesses',
      blocks: [
        { type: 'text', text: 'Property treatment enquiries for accommodation, pet-related premises and managed properties' },
        {
          type: 'text',
          text: 'Flea or tick activity can affect shared spaces, particularly where animals have access. Correct identification and coordination with appropriate animal care are important.'
        },
        {
          type: 'text',
          text: 'We can discuss suitable property treatment, preparation and follow-up requirements. Animal treatment is a separate veterinary matter.'
        },
        { type: 'actions', links: [{ label: 'Discuss your premises', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }] },
        {
          type: 'cards',
          cards: [
            { title: 'Rental and managed accommodation', body: ['Discuss reported activity, affected rooms and access arrangements.'] },
            { title: 'Pet-related businesses', body: ['Plan property assessment around animals, occupancy and appropriate veterinary care.'] },
            {
              title: 'Offices and shared facilities',
              body: ['Assess reported activity and potential sources before recommending environmental control.']
            },
            { title: 'Monitoring and prevention', body: ['Discuss cleaning, monitoring and any recommended follow-up for recurring activity.'] },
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
      id: 'preparation', title: 'Prepare pet areas for a flea visit.',
      blocks: [
        {
          type: 'text',
          text: 'Discuss pet bedding, affected rooms and any veterinary care before the appointment; follow the preparation instructions provided.'
        },
        {
          type: 'cards',
          cards: [
            {
              title: 'Before the visit',
              body: [
                [
                  'Speak with a veterinarian about appropriate pet flea or tick protection.',
                  'Wash pet bedding as the fabric allows.',
                  'Vacuum carpets, rugs and floor edges before the visit if advised.',
                  'Tell the technician about pets, aquariums and children\'s play areas.'
                ]
              ]
            },
            {
              title: 'After the visit',
              body: [
                [
                  'Continue veterinary-recommended pet protection.',
                  'Vacuum regularly and dispose of vacuum contents carefully.',
                  'Follow re-entry and cleaning instructions.',
                  'Monitor for newly emerged fleas over the following weeks.'
                ]
              ]
            }
          ]
        },
        {
          type: 'panel', title: 'Reduce future fleas and outdoor tick exposure.',
          body: [
            [
              '**Maintain veterinary parasite care:** Maintain appropriate pet parasite prevention.',
              '**Wash suitable pet bedding:** Wash pet bedding and vacuum resting areas.',
              '**Vacuum carpets and resting areas:** Manage outdoor vegetation and wildlife access where practical.',
              '**Review outdoor exposure:** Check people and pets for ticks after outdoor activity.'
            ]
          ]
        }
      ]
    },
    {
      id: 'species', title: 'Know the differences between fleas and ticks',
      blocks: [
        { type: 'text', text: 'Correct identification avoids treating the wrong source.' },
        {
          type: 'cards',
          cards: [
            { title: 'Adult fleas', body: ['Small, dark, jumping insects often noticed around ankles, rugs or animal bedding.'] },
            {
              title: 'Immature flea stages',
              body: ['Eggs and larvae develop in protected environmental areas; pupae can continue emerging after initial control.']
            },
            { title: 'Ticks on skin or fur', body: ['Ticks attach to people or animals, and their removal has specific Australian safety guidance.'] },
            {
              title: 'Other causes of bites',
              body: ['Bite marks alone do not establish whether fleas, bed bugs, mosquitoes or another cause is involved.']
            }
          ]
        }
      ]
    },
    {
      title: 'How to recognise flea and tick concerns.',
      blocks: [
        { type: 'text', text: 'Recurring fleas near pet bedding or carpets and suspected ticks are reasons to seek identification and advice.' },
        {
          type: 'cards',
          cards: [
            { title: 'Jumping insects', body: ['Adult fleas move rapidly around carpets and pet-resting zones.'] },
            { title: 'Pet scratching', body: ['A possible flea sign, but confirm with veterinary assessment.'] },
            { title: 'Flea pupae', body: ['Protected pupae may produce new adults after initial treatment.'] },
            { title: 'Attached ticks', body: ['Ticks require Australian-specific bite advice, not the same environmental treatment as fleas.'] }
          ]
        }
      ]
    },
    {
      title: 'Why DIY flea treatments often fail',
      blocks: [
        {
          type: 'text',
          text: 'Visible adult fleas are only one part of the flea life cycle. Property treatment and appropriate veterinary care address different parts of the problem; follow-up may be needed.'
        },
        { type: 'subheading', text: 'Why flea control sometimes takes time.' },
        { type: 'text', text: 'Property treatment and appropriate veterinary care address different parts of a flea problem.' },
        { type: 'text', text: 'Contact us to discuss an appropriate plan and the proposed scope for your property.' },
        {
          type: 'cards',
          cards: [
            { title: 'Multiple life stages', body: ['Pupae may remain protected while other stages respond.'] },
            { title: 'Pets and premises together', body: ['Veterinary guidance is separate but important.'] },
            { title: 'Target the resting zones', body: ['Environmental stages accumulate where animals spend time.'] },
            { title: 'Different advice for ticks', body: ['Tick bites require medical or veterinary guidance, not just household spraying.'] }
          ]
        }
      ]
    },
    {
      id: 'faqs', title: 'Frequently asked questions',
      blocks: [
        { type: 'text', text: 'Useful information before arranging a service.' },
        { type: 'text', text: 'Reference: [official or specialist guidance](https://www.health.vic.gov.au/environmental-health/fleas-pest-control).' },
        {
          type: 'faqs',
          items: [
            {
              question: 'How much does flea and tick control cost in Melbourne?',
              answer: ['Your price depends on the property, infestation and treatment required and is confirmed before booking. Pricing depends on the pest identified, affected indoor or outdoor areas and recommended follow-up. We confirm the scope and price before booking.']
            },
            {
              question: 'Why are fleas still jumping after treatment?',
              answer: ['Fleas can emerge from protected pupae after initial treatment. Monitoring and coordinated pet control remain important.']
            },
            {
              question: 'Can you treat my dog or cat?',
              answer: ['Animal medicines and parasite prevention should be discussed with a veterinarian, not supplied as household pest control.']
            },
            {
              question: 'Will one visit remove all flea stages?',
              answer: ['Not necessarily. Treatment and monitoring should account for the flea life cycle.']
            },
            {
              question: 'Should I vacuum before or after treatment?',
              answer: ['Follow instructions specific to the selected product and surface. Vacuuming often forms part of the plan.']
            },
            {
              question: 'What if a tick is attached to a person?',
              answer: ['Australian guidance advises against squeezing or forcibly removing an attached tick. Refer to Healthdirect\'s current tick guidance or seek medical care.']
            },
            {
              question: 'Is tick control the same as flea spraying?',
              answer: ['No. Ticks and fleas differ in behaviour, habitat and human-health considerations.']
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
      title: 'Professional flea & tick control across Melbourne',
      blocks: [
        {
          type: 'text',
          text: 'We provide residential and commercial flea & tick control throughout metropolitan Melbourne. Choose your suburb to explore local pest control services.'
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
    title: 'Request a Flea & Tick Control Quote',
    text: ['Tell us whether you have found fleas or ticks, where activity occurs and whether there are pets at the property.'],
    small: ['Personalised quotes · Metropolitan Melbourne', 'Appointments and service scope subject to confirmation.'],
    asideTitle: 'Tell us about your pest problem.',
    aside: [
      'We will discuss your site, explain the next step and confirm the proposed quote before any work.',
      'Use the form on this page or call us directly.'
    ],
    formTitle: 'Request your pest control quote.', formText: 'Leave your details and we’ll contact you to discuss your enquiry.',
    formCall: 'Prefer to talk? [Call 0406 161 308](tel:+61406161308)',
    formPrivacy: 'We use your details to respond to your enquiry. Read our [privacy information](/content/privacy-policy).',
    service: 'Flea & Tick Control'
  },
  related: [
    { label: 'End-of-lease treatments', href: '/services/end-of-lease-pest-control' },
    { label: 'Residential pest control', href: '/services/residential-pest-control' }
  ]
};
