import { PageContent } from '../page-content.model';

export const page: PageContent = {
  label: 'Millipede control',
  title: 'Millipede control in Melbourne',
  seoTitle: 'Millipede Control Melbourne | A1 Termite & Pest Control',
  metaDescription: 'Professional millipede assessment, prevention and targeted pest control for Melbourne homes and businesses.',
  hero: {
    lead: 'Stop millipedes making their way indoors',
    text: 'Finding millipedes on floors, walls or around the garage? We check how they are getting in and recommend treatment and prevention to suit your property.',
    points: ['Melbourne property enquiries', 'Clear personalised quotes']
  },
  sections: [
    {
      title: 'Why choose A1 for millipede control?',
      blocks: [
        {
          type: 'cards',
          cards: [
            { title: 'Licensed local technicians', body: ['Professional pest control across Melbourne.'] },
            { title: 'Source-focused inspection', body: ['Identify likely entry points, moisture and outdoor shelter.'] },
            { title: 'Upfront pricing', body: ['Scope and price agreed before work.'] },
            { title: 'Prevention & aftercare', body: ['Practical advice on entry points and damp areas.'] }
          ]
        }
      ]
    },
    {
      blocks: [
        {
          type: 'links',
          label: 'On this page',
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
      title: 'Deal with millipedes where they start',
      blocks: [
        { type: 'text', text: '**Most millipedes found indoors have walked in from the garden.**' },
        {
          type: 'text',
          text: 'Millipedes usually live outside in moist organic matter such as leaf litter, mulch and compost, where they feed on decaying plant material. They can move into buildings when conditions change, for example after rain or during dry weather.'
        },
        {
          type: 'text',
          text: 'Some are attracted to lights at night. Treating only the ones indoors leaves the outdoor population and the way in unchanged.'
        }
      ]
    },
    {
      title: 'Why recurring millipede activity is worth addressing',
      blocks: [
        {
          type: 'cards',
          cards: [
            { title: 'Numbers indoors', body: ['Large movements can bring many millipedes into living areas and garages.'] },
            {
              title: 'Odour and staining',
              body: ['Some species release a smelly fluid when disturbed or crushed, which can mark surfaces and irritate skin.']
            },
            { title: 'A sign of moisture', body: ['Repeated activity can point to damp areas or drainage that need attention.'] }
          ],
          columns: 3
        },
        {
          type: 'actions',
          links: [{ label: 'Get a free quote', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }]
        }
      ]
    },
    {
      id: 'methods',
      title: 'Our millipede treatment methods',
      blocks: [
        {
          type: 'cards',
          cards: [
            { title: 'Identification', body: ['Distinguish millipedes from centipedes and other crawling pests.'] },
            {
              title: 'Perimeter treatment',
              body: ['Apply suitable products around entry areas and outdoor harbourage where appropriate.']
            },
            { title: 'Exclusion advice', body: ['Recommend door seals, screens and sealing of accessible gaps.'] },
            {
              title: 'Moisture and shelter management',
              body: ['Advise on leaf litter, mulch, drainage and lighting near the building.']
            }
          ]
        }
      ]
    },
    {
      id: 'process',
      title: 'What’s included in our millipede control process',
      blocks: [
        { type: 'text', text: 'We address the source of recurring entry as well as the immediate nuisance.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'Identify the pest',
              body: ['Review sightings and confirm what is coming inside.'],
              more: { label: 'What this involves', text: ['Where and when you see them helps show the source.'] }
            },
            {
              title: 'Inspect access and shelter',
              body: ['Check entry points, moisture, leaf litter and external conditions.'],
              more: { label: 'What this involves', text: ['Garden beds against walls and gaps under doors are common places to look.'] }
            },
            {
              title: 'Carry out targeted management',
              body: ['Agree the treatment scope, any product restrictions and the price before work.'],
              more: { label: 'What this involves', text: ['Treatment is planned around pets, children and garden use.'] }
            },
            {
              title: 'Review prevention',
              body: ['Recommend exclusion and moisture steps and discuss follow-up if needed.'],
              more: { label: 'What this involves', text: ['Weather can cause new movement, so monitoring matters.'] }
            }
          ],
          steps: true
        }
      ]
    },
    {
      id: 'pricing',
      title: 'Millipede control pricing Melbourne',
      blocks: [
        {
          type: 'panel',
          title: 'Personalised service quote',
          body: [
            'Tell us where millipedes appear and how often they get in. We will explain the proposed inspection and treatment scope.',
            ['Areas where activity is seen', 'Outdoor shelter and moisture', 'Extent of treatment', 'Follow-up requirements'],
            'Pricing is based on the affected areas, extent of activity, external access and proposed treatment.',
            '**What will the quote include?** We explain the proposed work, total amount payable, whether GST applies and any preparation requirements.',
            '**What about follow-up?** Any recommended follow-up and its cost will be explained in your proposed quote.'
          ],
          actions: [{ label: 'Get a free quote', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }]
        }
      ]
    },
    {
      blocks: [
        {
          type: 'panel',
          tone: 'dark',
          title: 'Need help with millipedes?',
          body: ['Discuss your property and request a personalised quote.'],
          actions: [{ label: 'Call 0406 161 308', href: 'tel:+61406161308' }, { label: 'Get a free quote', href: '#quote' }]
        }
      ]
    },
    {
      id: 'commercial',
      title: 'Millipede control for Melbourne businesses',
      blocks: [
        { type: 'text', text: 'Assessment of entrances, storage areas and grounds for businesses and shared properties' },
        {
          type: 'text',
          text: 'Millipedes can enter loading areas, storerooms and ground-floor spaces. Premises layout, service timing and monitoring needs are considered before agreeing a plan.'
        },
        {
          type: 'actions',
          links: [{ label: 'Discuss your premises', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }]
        },
        {
          type: 'cards',
          cards: [
            { title: 'Warehouses and loading areas', body: ['Assess doors, docks and external perimeter conditions.'] },
            { title: 'Schools and childcare centres', body: ['Plan treatment around occupancy and outdoor play areas.'] },
            { title: 'Offices and retail premises', body: ['Check entrances, lighting and damp garden edges.'] },
            {
              title: 'Flexible commercial appointments',
              body: [
                'Discuss operating hours and site access when requesting a quote. After-hours and weekend appointments are subject to availability.'
              ]
            }
          ]
        },
        { type: 'links', links: [{ label: 'Explore commercial pest management', href: '/services/commercial-pest-control' }] }
      ]
    },
    {
      id: 'preparation',
      title: 'Practical preparation and aftercare',
      blocks: [
        { type: 'text', text: 'Environmental conditions can influence recurring millipede activity.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'Before the visit',
              body: [
                [
                  'Note where and when you have seen millipedes.',
                  'Tell us about pets, ponds, aquariums and vegetable gardens.',
                  'Clear access to doors, garage edges and perimeter walls.',
                  'Leave some activity visible so it can be identified.'
                ]
              ]
            },
            {
              title: 'After the visit',
              body: [
                [
                  'Follow treatment-specific re-entry instructions.',
                  'Sweep or vacuum dead millipedes rather than crushing them.',
                  'Keep door seals and screens in good repair.',
                  'Tell us about continued activity, especially after weather changes.'
                ]
              ]
            }
          ]
        },
        {
          type: 'panel',
          title: 'Reduce millipedes around your property',
          body: [
            [
              '**Clear leaf litter:** Keep organic material away from walls and entrances.',
              '**Manage moisture:** Fix leaks, improve drainage and avoid overwatering beds beside the house.',
              '**Close gaps:** Seal under doors and around service penetrations where practical.',
              '**Think about lighting:** Reduce unnecessary outdoor lights near entrances at night.'
            ]
          ]
        }
      ]
    },
    {
      id: 'species',
      title: 'Know the millipedes around your property',
      blocks: [
        { type: 'text', text: 'Millipedes are not insects. They have many body segments, most carrying two pairs of legs.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'Portuguese millipede',
              body: ['An introduced dark millipede that can appear in large numbers in southern Australia and is drawn to light.']
            },
            { title: 'Native millipedes', body: ['Usually stay in gardens and bush, helping break down plant material.'] },
            { title: 'Centipedes', body: ['Flatter, faster, with one pair of legs per segment, and need different handling.'] },
            { title: 'Slaters', body: ['Grey, segmented and often found in the same damp places.'] }
          ]
        }
      ]
    },
    {
      title: 'Signs of a millipede problem',
      blocks: [
        { type: 'text', text: 'Check damp, sheltered places and the edges of the building.' },
        {
          type: 'cards',
          cards: [
            { title: 'Millipedes on floors or walls', body: ['Often seen in the morning after moving overnight.'] },
            { title: 'Activity near doors and garages', body: ['Gaps at thresholds are a common way in.'] },
            { title: 'Curled or dried millipedes', body: ['Many die indoors, where it is too dry for them.'] },
            { title: 'Numbers in mulch and leaf litter', body: ['A large outdoor population can keep feeding the problem.'] }
          ]
        }
      ]
    },
    {
      title: 'Why DIY millipede control often falls short',
      blocks: [
        { type: 'text', text: 'Spraying the millipedes you can see does not stop more arriving from outside.' },
        { type: 'text', text: 'Lasting improvement usually needs treatment together with exclusion and less damp shelter.' },
        {
          type: 'cards',
          cards: [
            { title: 'Find the way in', body: ['Small gaps beneath doors and around pipes are easy to miss.'] },
            { title: 'Treat the right places', body: ['Outdoor edges and harbourage matter more than open floors.'] },
            { title: 'Use products safely', body: ['Labels, pets, waterways and gardens all need to be considered.'] },
            { title: 'Manage conditions', body: ['Without changes to moisture and shelter, activity can return.'] }
          ]
        }
      ]
    },
    {
      id: 'faqs',
      title: 'Frequently asked questions',
      blocks: [
        {
          type: 'faqs',
          items: [
            {
              question: 'How much does millipede control cost in Melbourne?',
              answer: [
                'Prices start from $180. Final prices will depend on the type of treatment, level of infestation, and size of the property.'
              ]
            },
            {
              question: 'Why are millipedes entering my property?',
              answer: [
                'They commonly live in moist organic matter outdoors. Changes in moisture and weather can contribute to movement into buildings through gaps.'
              ]
            },
            {
              question: 'Are millipedes insects?',
              answer: ['No. They are many-legged arthropods, not insects. Correct identification helps guide management.']
            },
            {
              question: 'Do millipedes damage houses?',
              answer: ['They are generally a nuisance rather than a structural timber pest.']
            },
            {
              question: 'Do millipedes bite?',
              answer: ['Millipedes do not bite people, but the fluid some release can irritate skin and eyes, so avoid handling them.']
            },
            {
              question: 'Can you stop them returning permanently?',
              answer: [
                'Exclusion and reducing damp shelter can help lower recurring activity, but surrounding conditions and pest pressure can change.'
              ]
            },
            {
              question: 'Do you treat warehouses and businesses?',
              answer: ['Yes, we can assess the affected premises and agree a suitable treatment scope and service timing.']
            }
          ]
        },
        {
          type: 'panel',
          title: 'Have a question?',
          body: ['Speak with our team or request your personalised quote.'],
          actions: [{ label: 'Get a free quote', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }]
        }
      ]
    },
    {
      title: 'Professional millipede control across Melbourne',
      blocks: [
        { type: 'text', text: 'We welcome residential and commercial millipede enquiries throughout metropolitan Melbourne.' },
        { type: 'suburb-checker' },
        { type: 'areas' }
      ]
    },
    {
      title: 'Other pest control services',
      blocks: [
        {
          type: 'text',
          text: 'Explore other treatment guides. Specialist availability and relevant authorisations are confirmed before booking.'
        },
        { type: 'other-services' },
        { type: 'links', links: [{ label: 'Protection plans', href: '/content/pest-protection-plans' }] }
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
    title: 'Request a millipede control quote',
    text: [
      'Tell us about the activity, your property and suburb. We confirm the treatment scope, availability and price before booking.'
    ],
    small: ['Personalised quotes across metropolitan Melbourne.', 'Appointments and service scope subject to confirmation.'],
    asideTitle: 'Tell us about your pest problem',
    aside: [
      'We will discuss your site, explain the next step and confirm the proposed quote before any work.',
      'Use the form on this page or call us directly.'
    ],
    formTitle: 'Request your pest control quote',
    formText: 'Leave your details and we’ll contact you to discuss your enquiry.',
    formCall: 'Prefer to talk? [Call 0406 161 308](tel:+61406161308)',
    formPrivacy: 'We use your details to respond to your enquiry. Read our [privacy policy](/privacy-policy).',
    service: 'Millipede Control'
  },
  related: [
    { label: 'General pest control', href: '/services/general-pest-control' },
    { label: 'Silverfish', href: '/services/silverfish-control' },
    { label: 'Residential pest control', href: '/services/residential-pest-control' }
  ]
};
