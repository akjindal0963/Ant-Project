import { PageContent } from '../page-content.model';

export const page: PageContent = {
  pageNumber: 15, label: 'Carpet Beetle Control', title: 'Carpet Beetle Control in Melbourne',
  seoTitle: 'Carpet Beetle Control Melbourne | A1 Termite & Pest Control',
  metaDescription: 'Carpet beetle control in Melbourne for wool, carpets and stored fabrics. Source identification, targeted treatment and prevention advice.',
  hero: {
    lead: 'Protect wool, carpets and stored fabrics',
    text: 'Finding unexplained holes, shed larval skins or beetles near a window? We investigate the feeding material and recommend a treatment plan that protects your belongings.',
    price: {
      label: 'Treatment pricing', value: 'Personalised quote',
      note: 'Your quote depends on the pest, property, infestation and agreed treatment scope.'
    },
    points: ['Melbourne property enquiries', 'Clear personalised quotes'], call: 'Call now · 0406 161 308'
  },
  sections: [
    {
      title: 'Why choose A1 for carpet beetle control?',
      blocks: [
        {
          type: 'cards',
          cards: [
            { title: 'Licensed Local Technicians', body: ['Professional pest control across Melbourne.'] },
            { title: 'Source-Focused Assessment', body: ['Investigate affected fabrics and hiding areas.'] },
            { title: 'Upfront Pricing', body: ['Scope and price agreed before work.'] },
            { title: 'Prevention & Aftercare', body: ['Guidance on cleaning and protecting textiles.'] }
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
      title: 'Get rid of carpet beetles at the source',
      blocks: [
        { type: 'text', text: '**The larvae—not the adult beetles—usually damage fabrics.**' },
        {
          type: 'text',
          text: 'Carpet beetle larvae feed on materials of animal origin, including wool, feathers, fur and lint containing natural fibres. Damage is often discovered in a wardrobe, stored rug, upholstery or carpet edge that has not been disturbed for months.'
        },
        {
          type: 'text',
          text: 'Adult beetles may appear near windows while larvae remain hidden among textiles. The first useful step is identifying the insect and finding the food source, rather than assuming every carpet needs spraying.'
        },
        { type: 'text', text: 'Discuss your specific property, access and treatment requirements before booking any work.' }
      ]
    },
    {
      title: 'Why Carpet Beetle Infestations Should Not Be Ignored',
      blocks: [
        {
          type: 'cards',
          cards: [
            { title: 'Damage to belongings', body: ['Larvae can feed on wool, animal fibres and other organic material in stored items.'] },
            { title: 'Concealed feeding sites', body: ['Lint and pet hair beneath furniture or along carpet edges can sustain larvae out of sight.'] },
            { title: 'Repeated sightings', body: ['Adult beetles near windows may signal a source elsewhere in the property.'] }
          ],
          columns: 3
        },
        { type: 'actions', links: [{ label: 'Get a Free Quote', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }] }
      ]
    },
    {
      id: 'methods', title: 'Our Carpet Beetle Treatment Methods',
      blocks: [
        {
          type: 'cards',
          cards: [
            {
              title: 'Source identification',
              body: ['Distinguish carpet beetle larvae from clothes moths and locate the material supporting development.']
            },
            {
              title: 'Cleaning and textile management',
              body: ['Recommend cleaning, laundering or specialist textile care where suitable for the affected items.']
            },
            {
              title: 'Targeted harbourage treatment',
              body: ['Select registered applications for appropriate cracks, edges and other affected locations; do not indiscriminately treat valuable fabrics.']
            },
            { title: 'Monitoring', body: ['Check whether new larvae or damage appear after the source and affected areas are addressed.'] }
          ]
        }
      ]
    },
    {
      id: 'process', title: 'Carpet Beetle Control Process – What’s Included',
      blocks: [
        { type: 'text', text: 'Cleaning and stored-item management are often central to effective carpet beetle control.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'Identify the insect and damage',
              body: ['Inspect larvae, adult insects, cast skins, damaged fabrics and likely storage locations.'],
              more: {
                label: 'What this involves',
                text: ['Carpet beetle larvae should be distinguished from clothes moth larvae before recommending treatment.']
              }
            },
            {
              title: 'Locate feeding sites',
              body: ['Check dark wardrobe corners, carpet junctions, pet-hair build-up, upholstered furniture and stored woollens.'],
              more: { label: 'What this involves', text: ['Adult beetles at windows may not be close to the material being damaged.'] }
            },
            {
              title: 'Clean and treat appropriate harbourage',
              body: ['Vacuum concealed edges, launder or professionally clean affected items as appropriate and consider targeted labelled products for persistent harbourage.'],
              more: {
                label: 'What this involves',
                text: ['Spraying valuable fabrics without checking fibre and product suitability may cause more damage.']
              }
            },
            {
              title: 'Monitor textiles and storage',
              body: ['Inspect cleaned storage, rugs and neighbouring rooms for fresh larvae or damage.'],
              more: { label: 'What this involves', text: ['Proper storage of clean natural-fibre items helps reduce reinfestation from unnoticed larvae.'] }
            }
          ],
          numbered: true
        }
      ]
    },
    {
      id: 'pricing', title: 'Carpet Beetle Control Pricing Melbourne',
      blocks: [
        {
          type: 'panel', title: 'Personalised service quote',
          body: [
            'Tell us where you have noticed beetles, larvae or damaged fabrics. We will explain the proposed inspection and treatment scope.',
            ['Affected rooms and textiles', 'Location of feeding material', 'Extent of cleaning and treatment', 'Follow-up requirements'],
            'Pricing depends on the extent of textile damage, affected rooms and concealed feeding sites.',
            '**What will the quote include?** We explain the proposed work, total amount payable, whether GST applies and any preparation requirements.',
            '**What about follow-up?** Any recommended follow-up and its cost will be explained in your proposed quote.',
            '**Specialist requirements** Any recommended cleaning, monitoring or return visit will be explained before booking.',
            'Your price depends on the property, infestation and treatment required and is confirmed before booking.'
          ],
          actions: [{ label: 'Get a Free Quote', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }]
        }
      ]
    },
    {
      blocks: [
        {
          type: 'panel', tone: 'dark', title: 'Need help with carpet beetles?',
          body: ['Discuss your property and request a personalised quote.'],
          actions: [{ label: 'Call 0406 161 308', href: 'tel:+61406161308' }, { label: 'Get a free quote', href: '#quote' }]
        }
      ]
    },
    {
      id: 'commercial', title: 'Carpet beetle control for Melbourne businesses',
      blocks: [
        { type: 'text', text: 'Targeted assessment for commercial interiors, accommodation and stored textiles' },
        {
          type: 'text',
          text: 'Carpet beetle larvae can damage susceptible natural fibres and stored materials. Identifying the feeding source is important before selecting treatment.'
        },
        { type: 'text', text: 'We can discuss affected carpets, furnishings and storage areas, then confirm a suitable treatment scope.' },
        { type: 'actions', links: [{ label: 'Discuss your premises', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }] },
        {
          type: 'cards',
          cards: [
            { title: 'Hotels and accommodation', body: ['Inspect affected furnishings, carpet edges and other likely feeding areas.'] },
            { title: 'Offices and retail premises', body: ['Assess activity around carpets, upholstered furniture and stored goods.'] },
            { title: 'Warehouses and textile storage', body: ['Identify vulnerable materials, concealed lint and potential feeding sites.'] },
            { title: 'Ongoing commercial pest management', body: ['Discuss cleaning, monitoring and targeted control for recurring activity.'] },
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
      id: 'preparation', title: 'Protect fabrics before treatment.',
      blocks: [
        {
          type: 'text',
          text: 'Identify affected fabrics and storage areas before the appointment; follow the instructions for cleaning and handling belongings.'
        },
        {
          type: 'cards',
          cards: [
            {
              title: 'Before the visit',
              body: [
                [
                  'Show the technician damaged fabrics and stored items.',
                  'Vacuum accessible edges, cupboards and under furniture if advised.',
                  'Separate suspect textiles for cleaning or treatment as appropriate.',
                  'Check fabric care labels before laundering or heat exposure.'
                ]
              ]
            },
            {
              title: 'After the visit',
              body: [
                [
                  'Continue regular vacuuming of edges and hidden lint traps.',
                  'Store clean natural-fibre textiles in sealed containers.',
                  'Inspect affected items periodically for fresh larval activity.',
                  'Follow any product-specific access and cleaning instructions.'
                ]
              ]
            }
          ]
        },
        {
          type: 'panel', title: 'Store wool and textiles to prevent damage.',
          body: [
            [
              '**Remove lint and pet hair:** Remove lint, pet hair and dust from sheltered areas.',
              '**Clean textiles before storage:** Inspect stored wool, fur, feathers and other animal fibres.',
              '**Use sealed storage:** Use sealed storage for clean seasonal garments.',
              '**Check dark storage areas:** Check second-hand rugs and textiles before bringing them inside.'
            ]
          ]
        }
      ]
    },
    {
      id: 'species', title: 'Know the carpet beetles around your property',
      blocks: [
        { type: 'text', text: 'Carpet beetles and clothes moths can damage similar materials but are different insects.' },
        {
          type: 'cards',
          cards: [
            { title: 'Hairy larvae', body: ['Small brownish larvae with bristles or shed skins along wardrobe shelves and carpet edges.'] },
            {
              title: 'Adult beetles at windows',
              body: ['Small beetles may be attracted to light; their presence alone does not identify the larval source.']
            },
            {
              title: 'Irregular textile damage',
              body: ['Holes in woollens, natural-fibre rugs, felt, feathers and stored fabrics deserve inspection.']
            },
            { title: 'Hidden lint and pet hair', body: ['Accumulated hair and animal material under furniture can feed developing larvae.'] }
          ]
        }
      ]
    },
    {
      title: 'Find the larvae before more fabrics are damaged.',
      blocks: [
        { type: 'text', text: 'Look for shed larval skins, irregular fabric damage and adult beetles near windows.' },
        {
          type: 'cards',
          cards: [
            { title: 'Brushing-like larvae', body: ['Bristled larvae near woollens or carpet edges can indicate an active source.'] },
            { title: 'Beetles on windows', body: ['Adults seeking light may be distant from the damaging larvae.'] },
            { title: 'Damage beneath furniture', body: ['Hidden edges of natural-fibre rugs can be overlooked for months.'] },
            { title: 'Cast skins in cupboards', body: ['Shed skins may reveal activity in stored garments and upholstery.'] }
          ]
        }
      ]
    },
    {
      title: 'Why DIY carpet beetle treatments often fail',
      blocks: [
        {
          type: 'text',
          text: 'Treating visible adult beetles may leave larvae feeding in stored fabrics or concealed areas. Identifying and addressing the feeding material is important.'
        },
        { type: 'subheading', text: 'A fabric-sensitive treatment plan.' },
        { type: 'text', text: 'A useful treatment plan addresses the feeding material and hiding places, not just visible adult beetles.' },
        { type: 'text', text: 'Contact us to discuss an appropriate plan and the proposed scope for your property.' },
        {
          type: 'cards',
          cards: [
            { title: 'Correct pest identification', body: ['Carpet beetles should not be confused with bed bugs or clothes moths.'] },
            { title: 'Find the feeding material', body: ['Larval sources matter more than occasional flying adults.'] },
            { title: 'Protect valuable textiles', body: ['Cleaning and approved treatments must suit the fabric.'] },
            { title: 'Monitor after cleaning', body: ['Fresh damage indicates activity that needs further attention.'] }
          ]
        }
      ]
    },
    {
      id: 'faqs', title: 'Frequently asked questions',
      blocks: [
        { type: 'text', text: 'Useful information before arranging a service.' },
        {
          type: 'text',
          text: 'Reference: [official or specialist guidance](https://australian.museum/learn/animals/insects/australian-carpet-beetles/).'
        },
        {
          type: 'faqs',
          items: [
            {
              question: 'How much does carpet beetle control cost in Melbourne?',
              answer: ['Your price depends on the property, infestation and treatment required and is confirmed before booking. Pricing depends on the extent of textile damage, affected rooms and concealed feeding sites. We confirm the scope and price before booking.']
            },
            {
              question: 'Why are beetles appearing at the window?',
              answer: ['Adult carpet beetles are attracted to light, while damaging larvae may be in another room or cupboard.']
            },
            {
              question: 'Do carpet beetles bite people?',
              answer: ['They do not feed on blood; the main concern is fabric damage and possible irritation from larval hairs.']
            },
            {
              question: 'Can carpet beetles damage wool carpets?',
              answer: ['Yes, particularly in undisturbed edges or furniture-covered areas containing natural fibres.']
            },
            {
              question: 'Are carpet beetles the same as clothes moths?',
              answer: ['No. Both can damage textiles, but their identification and treatment details differ.']
            },
            {
              question: 'Should I throw out my clothes?',
              answer: ['Not automatically. Inspect, clean and safely store the items using suitable fabric-care methods.']
            },
            {
              question: 'Will spraying one carpet solve the infestation?',
              answer: ['Not if larvae are breeding in wardrobe fabrics, furniture or lint elsewhere.']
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
      title: 'Professional carpet beetle control across Melbourne',
      blocks: [
        {
          type: 'text',
          text: 'We provide residential and commercial carpet beetle control throughout metropolitan Melbourne. Choose your suburb to explore local pest control services.'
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
    title: 'Request a Carpet Beetle Control Quote',
    text: ['Tell us where you have found insects, shed skins or fabric damage. Photos and details of the affected materials will help us quote.'],
    small: ['Personalised quotes · Metropolitan Melbourne', 'Appointments and service scope subject to confirmation.'],
    asideTitle: 'Tell us about your pest problem.',
    aside: [
      'We will discuss your site, explain the next step and confirm the proposed quote before any work.',
      'Use the form on this page or call us directly.'
    ],
    formTitle: 'Request your pest control quote.', formText: 'Leave your details and we’ll contact you to discuss your enquiry.',
    formCall: 'Prefer to talk? [Call 0406 161 308](tel:+61406161308)',
    formPrivacy: 'We use your details to respond to your enquiry. Read our [privacy information](/content/privacy-policy).',
    service: 'Carpet Beetle Control'
  },
  related: [
    { label: 'Carpet moths', href: '/services/carpet-moth-control' },
    { label: 'Silverfish', href: '/services/silverfish-control' },
    { label: 'Residential pest control', href: '/services/residential-pest-control' }
  ]
};
