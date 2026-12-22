import { PageContent } from '../page-content.model';

export const page: PageContent = {
  pageNumber: 14, label: 'Silverfish Control', title: 'Silverfish Control in Melbourne',
  seoTitle: 'Silverfish Control Melbourne | A1 Termite & Pest Control',
  metaDescription: 'Silverfish control in Melbourne. Inspection of storage areas, targeted treatment, moisture management and prevention advice.',
  hero: {
    lead: 'Protect books, papers and stored belongings',
    text: 'Seeing silverfish in a bathroom, wardrobe or storage cupboard? We inspect likely hiding places, moisture conditions and vulnerable materials to recommend targeted control.',
    price: {
      label: 'Treatment pricing', value: 'Personalised quote',
      note: 'Your quote depends on the pest, property, infestation and agreed treatment scope.'
    },
    points: ['Melbourne property enquiries', 'Clear personalised quotes'], call: 'Call now · 0406 161 308'
  },
  sections: [
    {
      title: 'Why choose A1 for silverfish control?',
      blocks: [
        {
          type: 'cards',
          cards: [
            { title: 'Licensed Local Technicians', body: ['Professional pest control across Melbourne.'] },
            { title: 'Targeted Silverfish Treatments', body: ['Focus on activity and likely hiding areas.'] },
            { title: 'Upfront Pricing', body: ['Scope and price agreed before work.'] },
            { title: 'Prevention & Aftercare', body: ['Guidance on moisture, storage and recurrence.'] }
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
      title: 'Get rid of silverfish at the source',
      blocks: [
        { type: 'text', text: '**Silverfish thrive in sheltered places with moisture and starch.**' },
        {
          type: 'text',
          text: 'Silverfish are wingless, fast-moving insects often seen when a light is switched on in a bathroom or laundry. They feed on materials such as paper, book binding adhesives, some fabrics and other starch-containing items.'
        },
        {
          type: 'text',
          text: 'A damp bathroom sighting may be only part of the problem. Cupboards, stored documents, wardrobes and rarely moved cardboard are other likely harbourage areas. Inspection and humidity reduction can matter as much as a targeted treatment.'
        },
        { type: 'text', text: 'Discuss your specific property, access and treatment requirements before booking any work.' }
      ]
    },
    {
      title: 'Why Silverfish Activity Should Not Be Ignored',
      blocks: [
        {
          type: 'cards',
          cards: [
            { title: 'Paper and storage damage', body: ['Silverfish may feed on paper, glues and starchy material in stored items.'] },
            { title: 'Concealed harbourage', body: ['Dark cupboards, cardboard boxes and cracks can sustain activity away from sight.'] },
            { title: 'Moisture conditions', body: ['Recurring sightings may point to damp storage, leaks or inadequate ventilation.'] }
          ],
          columns: 3
        },
        { type: 'actions', links: [{ label: 'Get a Free Quote', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }] }
      ]
    },
    {
      id: 'methods', title: 'Our Silverfish Treatment Methods',
      blocks: [
        {
          type: 'cards',
          cards: [
            {
              title: 'Storage and harbourage inspection',
              body: ['Check accessible cupboards, bookcases, skirting edges and humid rooms for insect activity and damage.']
            },
            { title: 'Monitoring', body: ['Use suitable monitoring to identify rooms and storage areas with persistent activity.'] },
            {
              title: 'Targeted professional treatments',
              body: ['Apply registered treatments to suitable sheltered areas where required, with care around valuable papers and fabrics.']
            },
            {
              title: 'Moisture and storage advice',
              body: ['Recommend dry storage, ventilation and removal of conditions that support the infestation.']
            }
          ]
        }
      ]
    },
    {
      id: 'process', title: 'Silverfish Control Process – What’s Included',
      blocks: [
        { type: 'text', text: 'A successful plan addresses accessible food materials and moisture conditions.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'Inspect likely habitats', body: ['Check laundries, bathrooms, wardrobes, bookshelves and stored boxes.'],
              more: { label: 'What this involves', text: ['Monitoring traps can help show which cupboards or rooms have the most activity.'] }
            },
            {
              title: 'Address moisture and storage conditions', body: ['Inspect leaks, ventilation and excessive humidity.'],
              more: { label: 'What this involves', text: ['Dry storage and sealed containers reduce access to vulnerable documents and fibres.'] }
            },
            {
              title: 'Select suitable targeted control',
              body: ['Where warranted, use appropriate labelled treatments in approved cracks, crevices or harbourage zones.'],
              more: { label: 'What this involves', text: ['Avoid unapproved pesticide contact with photographs, books or valuable personal items.'] }
            },
            {
              title: 'Review storage and monitor activity', body: ['Check cleaned spaces for fresh insects or damage.'],
              more: { label: 'What this involves', text: ['Persistent activity can mean harbourage remains in ceiling voids or other sheltered areas.'] }
            }
          ],
          numbered: true
        }
      ]
    },
    {
      id: 'pricing', title: 'Silverfish Control Pricing Melbourne',
      blocks: [
        {
          type: 'panel', title: 'Personalised service quote',
          body: [
            'Tell us where silverfish are appearing and which belongings are affected. We will confirm the proposed treatment and cost.',
            [
              'Affected cupboards and rooms',
              'Moisture and harbourage conditions',
              'Accessibility of stored materials',
              'Treatment and monitoring required'
            ],
            'Pricing depends on affected rooms, vulnerable stored materials, moisture conditions and access.',
            '**What will the quote include?** We explain the proposed work, total amount payable, whether GST applies and any preparation requirements.',
            '**What about follow-up?** Any recommended follow-up and its cost will be explained in your proposed quote.',
            '**Service scope** We will explain any recommended monitoring and moisture-related prevention steps.',
            'Your price depends on the property, infestation and treatment required and is confirmed before booking.'
          ],
          actions: [{ label: 'Get a Free Quote', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }]
        }
      ]
    },
    {
      blocks: [
        {
          type: 'panel', tone: 'dark', title: 'Need help with silverfish?',
          body: ['Discuss your property and request a personalised quote.'],
          actions: [{ label: 'Call 0406 161 308', href: 'tel:+61406161308' }, { label: 'Get a free quote', href: '#quote' }]
        }
      ]
    },
    {
      id: 'commercial', title: 'Silverfish control for Melbourne businesses',
      blocks: [
        { type: 'text', text: 'Targeted assessment for offices, storage facilities and commercial properties' },
        {
          type: 'text',
          text: 'Silverfish can affect paper, books and susceptible stored materials, especially in concealed or damp areas. Moisture and storage conditions can influence recurring activity.'
        },
        {
          type: 'text',
          text: 'We discuss affected areas and appropriate treatment options, along with practical moisture and storage recommendations.'
        },
        { type: 'actions', links: [{ label: 'Discuss your premises', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }] },
        {
          type: 'cards',
          cards: [
            {
              title: 'Offices and document storage',
              body: ['Inspect reported activity around filing areas, cupboards and vulnerable paper materials.']
            },
            { title: 'Libraries, schools and archives', body: ['Discuss assessment around books and records with attention to valuable materials.'] },
            { title: 'Retail stores and warehouses', body: ['Assess activity near packaging, stock and concealed storage areas.'] },
            {
              title: 'Ongoing prevention and monitoring',
              body: ['Discuss moisture reduction, improved storage and targeted monitoring where needed.']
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
      id: 'preparation', title: 'Protect papers before treatment.',
      blocks: [
        { type: 'text', text: 'Provide access to affected storage areas and let us know about leaks or persistent dampness.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'Before the visit',
              body: [
                [
                  'Provide access to cupboards and skirting edges.',
                  'Move delicate books and textiles as directed.',
                  'Report leaks and damp areas.',
                  'Keep children and pets clear of treatment areas.'
                ]
              ]
            },
            {
              title: 'After the visit',
              body: [
                [
                  'Follow product-specific re-entry and cleaning instructions.',
                  'Improve ventilation and address leaks.',
                  'Store vulnerable papers and fabrics securely.',
                  'Monitor activity in previously affected areas.'
                ]
              ]
            }
          ]
        },
        {
          type: 'panel', title: 'Keep storage dry and less suitable.',
          body: [
            [
              '**Keep storage dry:** Reduce excess humidity and repair leaks.',
              '**Vacuum skirting edges:** Vacuum skirting edges and storage areas.',
              '**Use suitable sealed storage:** Keep paper and fabric items in dry sealed storage.',
              '**Check boxes and bookcases:** Reduce clutter in sheltered cupboards.'
            ]
          ]
        }
      ]
    },
    {
      id: 'species', title: 'Know where silverfish live and feed',
      blocks: [
        { type: 'text', text: 'Activity is frequently missed because silverfish hide during daylight.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'Appearance and movement',
              body: ['Slender silvery-grey insects with long antennae and three tail filaments, moving quickly when disturbed.']
            },
            { title: 'Bathroom and laundry sightings', body: ['Warm or damp sheltered spaces may support activity.'] },
            {
              title: 'Damage to stored paper',
              body: ['Book bindings, documents, photographs, wallpaper paste and other starchy material can be damaged.']
            },
            { title: 'Hidden storage areas', body: ['Cardboard boxes, under-shelf gaps and closet edges can provide quiet harbourage.'] }
          ]
        }
      ]
    },
    {
      title: 'Where silverfish hide and feed.',
      blocks: [
        { type: 'text', text: 'Look for silverfish in damp or concealed areas and damage to paper or stored materials.' },
        {
          type: 'cards',
          cards: [
            { title: 'Silver flashes at night', body: ['Their fast movement and nocturnal habits make silverfish easy to miss.'] },
            { title: 'Book and paper damage', body: ['Starches and bindings can be a food source.'] },
            { title: 'Damp wardrobes', body: ['Humidity and undisturbed storage can encourage activity.'] },
            { title: 'Old cardboard boxes', body: ['Sheltered boxes and cupboards may hide insects long after bathroom sightings stop.'] }
          ]
        }
      ]
    },
    {
      title: 'Why DIY silverfish treatments often fail',
      blocks: [
        {
          type: 'text',
          text: 'Treating visible silverfish without addressing concealed hiding places, moisture or vulnerable stored materials may leave activity ongoing.'
        },
        { type: 'subheading', text: 'Protect documents and belongings.' },
        { type: 'text', text: 'Targeted control should address hiding places and moisture conditions alongside the affected belongings.' },
        { type: 'text', text: 'Contact us to discuss an appropriate plan and the proposed scope for your property.' },
        {
          type: 'cards',
          cards: [
            { title: 'Identify feeding sources', body: ['Paper glue, stored textiles and organic debris attract silverfish.'] },
            { title: 'Check hidden cabinets', body: ['Silverfish can persist where surfaces are rarely disturbed.'] },
            { title: 'Handle valuables carefully', body: ['Books and photographs need material-sensitive advice.'] },
            { title: 'Control moisture', body: ['Humidity and leakage are often part of the problem.'] }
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
          text: 'Reference: [official or specialist guidance](https://www.health.vic.gov.au/sites/default/files/migrated/files/collections/policies-and-guidelines/p/technical-note-number-22---silverfish.pdf).'
        },
        {
          type: 'faqs',
          items: [
            {
              question: 'How much does silverfish control cost in Melbourne?',
              answer: ['Your price depends on the property, infestation and treatment required and is confirmed before booking. Pricing depends on affected rooms, vulnerable stored materials, moisture conditions and access. We confirm the scope and price before booking.']
            },
            {
              question: 'Do silverfish bite people?',
              answer: ['Silverfish are not generally a biting pest. The main concern is damage to belongings.']
            },
            { question: 'Why do I see them in my bathroom?', answer: ['Damp and sheltered environments can be attractive to silverfish.'] },
            {
              question: 'Can they damage books and photographs?',
              answer: ['Yes. Some species feed on starches and materials associated with bindings and paper.']
            },
            {
              question: 'Will dehumidifying fix silverfish?',
              answer: ['Reducing moisture can help, but persistent infestations may require further inspection.']
            },
            {
              question: 'Do I need to discard all my books?',
              answer: ['No. Protect vulnerable items in dry sealed storage and inspect them before deciding on disposal.']
            },
            {
              question: 'Will general spraying reach insects inside storage?',
              answer: ['Not reliably. Treatment should follow inspection and avoid contaminating delicate belongings.']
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
      title: 'Professional silverfish control across Melbourne',
      blocks: [
        {
          type: 'text',
          text: 'We provide residential and commercial silverfish control throughout metropolitan Melbourne. Choose your suburb to explore local pest control services.'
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
    title: 'Request a Silverfish Control Quote',
    text: ['Tell us where silverfish are appearing and whether books, paper or fabrics show damage.'],
    small: ['Personalised quotes · Metropolitan Melbourne', 'Appointments and service scope subject to confirmation.'],
    asideTitle: 'Tell us about your pest problem.',
    aside: [
      'We will discuss your site, explain the next step and confirm the proposed quote before any work.',
      'Use the form on this page or call us directly.'
    ],
    formTitle: 'Request your pest control quote.', formText: 'Leave your details and we’ll contact you to discuss your enquiry.',
    formCall: 'Prefer to talk? [Call 0406 161 308](tel:+61406161308)',
    formPrivacy: 'We use your details to respond to your enquiry. Read our [privacy information](/content/privacy-policy).',
    service: 'Silverfish Control'
  },
  related: [
    { label: 'Carpet moths', href: '/services/carpet-moth-control' },
    { label: 'Carpet beetles', href: '/services/carpet-beetle-control' },
    { label: 'General pest control', href: '/services/general-pest-control' }
  ]
};
