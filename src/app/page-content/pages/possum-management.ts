import { PageContent } from '../page-content.model';

export const page: PageContent = {
  pageNumber: 19, label: 'Possum Management', title: 'Possum Management in Melbourne',
  seoTitle: 'Possum Management Melbourne | A1 Termite & Pest Control',
  metaDescription: 'Possum management enquiries in Melbourne. Identification, humane lawful exclusion options and authorised wildlife specialist guidance.',
  hero: {
    lead: 'Hearing possums in your roof?',
    text: 'Scratching or heavy movement in a roof cavity can be concerning. Possums are protected wildlife, so identification and lawful, humane management come before any trapping or exclusion.',
    price: { label: 'Specialist service', value: 'Personalised quote', note: 'Pricing depends on the assessment, property and agreed treatment scope.' },
    points: ['Melbourne property enquiries', 'Clear personalised quotes'],
    note: '**Specialist information only.** Direct service availability, qualifications and referrals must be confirmed before booking.',
    call: 'Call now · 0406 161 308'
  },
  sections: [
    {
      title: 'Why choose A1 for possum management?',
      blocks: [
        {
          type: 'cards',
          cards: [
            { title: 'Melbourne-Based Service', body: ['Local advice for homes and businesses.'] },
            { title: 'Roof & Entry Assessment', body: ['Investigate likely activity and access points.'] },
            { title: 'Upfront Pricing', body: ['Scope and price agreed before work.'] },
            { title: 'Responsible Next Steps', body: ['Discuss lawful management or referral where needed.'] }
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
      title: 'Identify the source of roof noises',
      blocks: [
        { type: 'text', text: '**Possums are protected wildlife, not ordinary roof pests.**' },
        {
          type: 'text',
          text: 'Common brushtail possums can use roof cavities for daytime shelter; ringtail possums are a different protected species with different legal restrictions. Rats can also make roof noises, so species identification matters before any exclusion or trapping.'
        },
        {
          type: 'text',
          text: 'Victoria regulates wildlife handling and possum control. Moving a brushtail possum to a bushland reserve is not a lawful default solution. A1 does not represent itself as a wildlife controller; authorised specialist arrangements must be confirmed first.'
        },
        {
          type: 'text',
          text: '**Specialist enquiry:** Please confirm availability and appropriate qualifications before booking. This page does not promise direct specialist work.'
        }
      ]
    },
    {
      title: 'When Possum Activity Needs Attention',
      blocks: [
        {
          type: 'cards',
          cards: [
            { title: 'Roof access', body: ['Regular movement may indicate that wildlife is using an opening in the roof or eaves.'] },
            { title: 'Disturbed occupants', body: ['Noises at night can affect sleep and may be mistaken for rodents.'] },
            {
              title: 'Animal welfare',
              body: ['Sealing an occupied opening can trap animals or separate dependent young; obtain specialist advice first.']
            }
          ],
          columns: 3
        },
        { type: 'actions', links: [{ label: 'Get a Free Quote', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }] }
      ]
    },
    {
      id: 'methods', title: 'Possum Management Options',
      blocks: [
        {
          type: 'cards',
          cards: [
            {
              title: 'Species and access assessment',
              body: ['Determine whether noises and other signs indicate a possum, rodent or another animal.']
            },
            {
              title: 'Authorised wildlife assistance',
              body: ['Where trapping or handling is required, consult an appropriately authorised wildlife controller. Direct trapping by A1 is not confirmed.']
            },
            {
              title: 'Lawful exclusion planning',
              body: ['A specialist can advise on access management, ensuring animals and dependent young are accounted for.']
            },
            { title: 'Repairs after clearance', body: ['Arrange appropriate roof or eave repairs only after lawful clearance is confirmed.'] }
          ]
        }
      ]
    },
    {
      id: 'process', title: 'Possum Management – What Happens Next',
      blocks: [
        { type: 'text', text: 'This information does not represent an offer of direct trapping or possum relocation by A1.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'Identify the animal and access point', body: ['Observe noises and activity without disturbing the roof cavity.'],
              more: { label: 'What this involves', text: ['Species identification determines what can lawfully be done.'] }
            },
            {
              title: 'Review non-harmful exclusion possibilities',
              body: ['An authorised wildlife specialist can advise on suitable one-way devices and roof access repairs.'],
              more: { label: 'What this involves', text: ['Exclusion must account for dependent young and should not trap an animal inside.'] }
            },
            {
              title: 'Follow strict wildlife conditions',
              body: ['Where lawful trapping of a brushtail possum is carried out, Victorian rules require humane trapping and same-property release close to capture, subject to the applicable conditions.'],
              more: {
                label: 'What this involves',
                text: ['Removing a possum to a distant location is not an acceptable standard service. Ringtail possum trapping requires separate authorisation.']
              }
            },
            {
              title: 'Make safe entry-proofing repairs',
              body: ['Once a specialist has confirmed the space is clear, appropriate building repairs can reduce re-entry.'],
              more: { label: 'What this involves', text: ['Loose roof tiles, damaged eaves and other gaps may require a suitable roof tradesperson.'] }
            }
          ],
          numbered: true
        }
      ]
    },
    {
      id: 'pricing', title: 'Possum Management Pricing Melbourne',
      blocks: [
        {
          type: 'panel', title: 'Personalised service quote',
          body: [
            'Describe the noises, suspected entry points and property access. We can discuss identification and the appropriate lawful specialist options.',
            [
              'Species and access assessment',
              'Roof layout and safe access',
              'Authorised specialist availability',
              'Exclusion and repair requirements'
            ],
            'Pricing depends on the animal identified, roof access, entry points and availability of authorised wildlife assistance.',
            '**What will the quote include?** We explain the proposed work, total amount payable, whether GST applies and any preparation requirements.',
            '**What about follow-up?** Any recommended follow-up and its cost will be explained in your proposed quote.',
            '**Specialist requirements** Wildlife authorisation and specialist availability must be confirmed before any regulated work.',
            '*A personalised quote is provided before booking. Specialist availability, authorisation where required, and final pricing are confirmed before booking.'
          ],
          actions: [{ label: 'Get a Free Quote', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }]
        }
      ]
    },
    {
      blocks: [
        {
          type: 'panel', tone: 'dark', title: 'Need help with possums?',
          body: ['Discuss your property and request a personalised quote.'],
          actions: [{ label: 'Call 0406 161 308', href: 'tel:+61406161308' }, { label: 'Get a free quote', href: '#quote' }]
        }
      ]
    },
    {
      id: 'commercial', title: 'Possum management for Melbourne businesses',
      blocks: [
        { type: 'text', text: 'Roof activity and wildlife enquiries for commercial and managed properties' },
        {
          type: 'text',
          text: 'Noises in roof cavities may indicate possums or other animals. Possums are protected wildlife, so correct identification and lawful, humane management are essential.'
        },
        {
          type: 'text',
          text: 'We can discuss reported activity and access conditions and appropriate specialist options. Regulated wildlife work requires confirmed authorisation and availability.'
        },
        { type: 'actions', links: [{ label: 'Discuss your premises', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }] },
        {
          type: 'cards',
          cards: [
            {
              title: 'Offices, retail stores and warehouses',
              body: ['Report roof noises and suspected access points without attempting to trap or seal animals inside.']
            },
            { title: 'Schools and childcare centres', body: ['Coordinate safe access and keep occupants away from affected areas.'] },
            {
              title: 'Property managers and body corporates',
              body: ['Discuss building access and lawful specialist assessment before exclusion or repairs.']
            },
            {
              title: 'Prevention after specialist clearance',
              body: ['Arrange appropriate advice on entry-point repairs once the animal has been lawfully managed.']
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
      id: 'preparation', title: 'Avoid trapping an animal inside.',
      blocks: [
        { type: 'text', text: 'Avoid trapping or sealing suspected entry points before the animal and its access have been assessed.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'Before the visit',
              body: [
                [
                  'Do not block an active entry hole.',
                  'Keep pets away from the animal.',
                  'Record when and where noises occur.',
                  'Do not trap, poison or relocate a possum yourself.'
                ]
              ]
            },
            {
              title: 'After the visit',
              body: [
                [
                  'Only seal access once an authorised specialist confirms the space is clear.',
                  'Check for dependent young before any exclusion work.',
                  'Repair damaged roof openings as advised.',
                  'Monitor for renewed roof access without disturbing wildlife.'
                ]
              ]
            }
          ]
        },
        {
          type: 'panel', title: 'Proof roof access only after lawful clearance.',
          body: [
            [
              '**Maintain roof and eaves:** Maintain roof tiles, vents and eaves.',
              '**Review overhanging access routes:** Trim branches where appropriate without harming wildlife habitat.',
              '**Confirm cavities are clear before sealing:** Keep food waste and pet food secured.',
              '**Monitor renewed activity:** Arrange humane, lawful exclusion advice early.'
            ]
          ]
        }
      ]
    },
    {
      id: 'species', title: 'Know which animal may be in your roof',
      blocks: [
        { type: 'text', text: 'Do not open or block an occupied roof space until the situation is assessed.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'Brushtail possum',
              body: ['Heavy nighttime thumping, movement through roof access points or sightings near eaves can be clues.']
            },
            { title: 'Ringtail possum', body: ['A different native possum; trapping ordinarily requires specific authorisation.'] },
            { title: 'Rats or mice', body: ['Light scratching, gnawing, droppings and small entry holes may indicate rodents instead.'] },
            {
              title: 'Dependent young',
              body: ['A mother and joey may use a sheltered roof space; trapping or exclusion without checking can cause harm.']
            }
          ]
        }
      ]
    },
    {
      title: 'Signs of protected wildlife in a roof.',
      blocks: [
        { type: 'text', text: 'Note when and where noises occur; roof sounds alone cannot reliably distinguish possums from rodents.' },
        {
          type: 'cards',
          cards: [
            { title: 'Heavy nighttime movement', body: ['Brushtail possums may produce thumps as they enter and leave roof spaces.'] },
            { title: 'Smaller scratching noises', body: ['Rats or mice can be confused with possums and need a different response.'] },
            { title: 'Open eaves or roof tiles', body: ['Loose edges can provide access to sheltering animals.'] },
            { title: 'Potential dependent young', body: ['Careless exclusion may separate joeys from adults; seek qualified wildlife advice.'] }
          ]
        }
      ]
    },
    {
      title: 'Why DIY possum removal can be unsafe',
      blocks: [
        {
          type: 'text',
          text: 'Sealing an opening before identifying the animal may trap it or dependent young inside. Possums are protected wildlife; regulated work requires appropriate authorisation.'
        },
        { type: 'subheading', text: 'Why possum management needs a specialist.' },
        { type: 'text', text: 'Correct identification and lawful, humane management are essential before any trapping or exclusion.' },
        { type: 'text', text: 'Contact us to discuss an appropriate plan and the proposed scope for your property.' },
        {
          type: 'cards',
          cards: [
            { title: 'Protected native wildlife', body: ['Possums are subject to different rules from introduced rodents.'] },
            { title: 'Humane, lawful action', body: ['Handling and release conditions must be followed.'] },
            { title: 'Avoid trapping young', body: ['Roof exclusion requires careful assessment of dependent animals.'] },
            { title: 'Repair the cause', body: ['Entry-proofing matters after lawful management.'] }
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
          text: 'Reference: [official or specialist guidance](https://www.vic.gov.au/wildlife-controller-licence-guide/wildlife-controller-licence-conditions).'
        },
        {
          type: 'faqs',
          items: [
            {
              question: 'How much does possum management cost in Melbourne?',
              answer: ['A personalised quote is provided before booking. Specialist availability, authorisation where required, and final pricing are confirmed before booking. Pricing depends on the animal identified, roof access, entry points and availability of authorised wildlife assistance. We confirm the scope and price before booking.']
            },
            {
              question: 'Can possums be relocated to another suburb?',
              answer: ['No. Victorian guidance prohibits relocating common brushtail possums away from the property and permits only limited same-property release when trapping is lawful.']
            },
            {
              question: 'Can I trap a ringtail possum?',
              answer: ['Ringtail possums are protected and require the appropriate authority; do not assume general possum-trapping rules apply.']
            },
            {
              question: 'Can I seal the roof opening during the day?',
              answer: ['Not until the space is confirmed clear and dependent young have been considered.']
            },
            {
              question: 'How can I tell if the sound is rats instead?',
              answer: ['Heavier thumping may indicate possums, while scratching or gnawing can suggest rodents. Inspection is important.']
            },
            {
              question: 'Does A1 have a wildlife controller licence?',
              answer: ['That has not been verified; this page provides information and potential specialist referral, not a direct trapping commitment.']
            },
            {
              question: 'What happens after a possum leaves the roof?',
              answer: ['Suitable proofing may prevent re-entry, but only when the cavity is safely clear.']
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
      title: 'Professional possum management across Melbourne',
      blocks: [
        {
          type: 'text',
          text: 'We welcome residential and commercial possum management enquiries throughout metropolitan Melbourne. Specialist services and appointment availability are subject to confirmation. Choose your suburb to explore local pest control services.'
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
    title: 'Discuss Your Possum Management Enquiry',
    text: ['Tell us where the noises occur, when you hear them and whether you have seen an animal entering the roof. We will discuss appropriate next steps.'],
    small: ['Personalised quotes · Metropolitan Melbourne', 'Appointments and service scope subject to confirmation.'],
    asideTitle: 'Tell us about your pest problem.',
    aside: [
      'We will discuss your site, explain the next step and confirm the proposed quote before any work.',
      'Use the form on this page or call us directly.'
    ],
    formTitle: 'Request your pest control quote.', formText: 'Leave your details and we’ll contact you to discuss your enquiry.',
    formCall: 'Prefer to talk? [Call 0406 161 308](tel:+61406161308)',
    formPrivacy: 'We use your details to respond to your enquiry. Read our [privacy information](/content/privacy-policy).',
    service: 'Possum Management'
  },
  related: [{ label: 'Rodent control', href: '/services/rodent-control' }, { label: 'Contact', href: '/contact' }]
};
