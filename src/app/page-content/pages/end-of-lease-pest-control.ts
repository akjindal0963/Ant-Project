import { PageContent } from '../page-content.model';

export const page: PageContent = {
  pageNumber: 25, label: 'End-of-Lease Pest Control', title: 'End-of-Lease Pest Control in Melbourne',
  seoTitle: 'End-of-Lease Pest Control Melbourne | A1 Termite & Pest Control',
  metaDescription: 'End-of-lease pest control and flea treatment enquiries in Melbourne. Clear scope, flexible appointments and service documentation.',
  hero: {
    lead: 'Arrange the right pest treatment before handing back the keys',
    text: 'Moving out with a pest treatment request from your property manager? We discuss the requested service, property access and timing, then confirm a quote before work begins.',
    price: {
      label: 'Treatment pricing', value: 'Personalised quote',
      note: 'Your quote depends on the pest, property, infestation and agreed treatment scope.'
    },
    points: ['Melbourne property enquiries', 'Clear personalised quotes'], call: 'Call now · 0406 161 308'
  },
  sections: [
    {
      title: 'Why choose A1 for end-of-lease pest control?',
      blocks: [
        {
          type: 'cards',
          cards: [
            { title: 'Licensed Local Technicians', body: ['Professional pest control across Melbourne.'] },
            { title: 'Lease-Specific Treatment', body: ['Confirm the pest service requested by your agent.'] },
            { title: 'Upfront Pricing', body: ['Scope and price agreed before work.'] },
            { title: 'Move-Out Scheduling', body: ['Discuss access, timing and service documentation.'] }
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
      title: 'Arrange the right pest treatment before moving out',
      blocks: [
        { type: 'text', text: '**Victoria does not impose blanket pest treatment on every departing renter.**' },
        {
          type: 'text',
          text: 'Pest responsibilities in Victorian rentals depend on the circumstances, the agreement and what caused the problem. For example, a flea infestation associated with an untreated pet may be different from pests entering through a pre-existing structural gap.'
        },
        {
          type: 'text',
          text: 'Before booking a treatment solely because an agent requested one, confirm the exact requirement, whether there is known pest activity and what documentation they expect. A quote should describe a genuine service—not an invented mandatory treatment.'
        },
        { type: 'text', text: 'Discuss your specific property, access and treatment requirements before booking any work.' }
      ]
    },
    {
      title: 'What to Organise Before Your Lease Ends',
      blocks: [
        {
          type: 'cards',
          cards: [
            { title: 'Confirm the requested service', body: ['Check the lease or written request so you do not pay for unrelated treatments.'] },
            { title: 'Plan around cleaning and moving', body: ['Coordinate access with removalists, cleaners and key handover.'] },
            { title: 'Keep service records', body: ['Confirm what documentation is included so you can pass it to your property manager.'] }
          ],
          columns: 3
        },
        { type: 'actions', links: [{ label: 'Get a Free Quote', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }] }
      ]
    },
    {
      id: 'methods', title: 'End-of-Lease Treatment Options',
      blocks: [
        {
          type: 'cards',
          cards: [
            {
              title: 'End-of-lease flea treatment',
              body: ['Where required, arrange environmental flea treatment with preparation and aftercare suited to the property.']
            },
            {
              title: 'Targeted pest treatment',
              body: ['If a specific infestation is reported, identify the pest and quote the work needed rather than assuming every rental needs a general spray.']
            },
            { title: 'Vacant property servicing', body: ['Agree access, cleaning sequence and re-entry arrangements before attendance.'] },
            {
              title: 'Service documentation',
              body: ['Record the work completed and provide agreed documentation for the renter or property manager.']
            }
          ]
        }
      ]
    },
    {
      id: 'process', title: 'End-of-Lease Pest Control Process – What’s Included',
      blocks: [
        { type: 'text', text: 'Confirm necessity, access and documentation before paying for a service.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'Check the requested service',
              body: ['Ask for the agent\'s written requirements and discuss the reported pest concern.'],
              more: {
                label: 'What this involves',
                text: ['A property manager\'s preference should not be automatically presented as a legal requirement.']
              }
            },
            {
              title: 'Confirm property access and timing',
              body: ['Arrange treatment around removalists, carpets, cleaning and key return.'],
              more: { label: 'What this involves', text: ['Some treatments need the rooms vacant or have specific preparation requirements.'] }
            },
            {
              title: 'Perform the agreed pest-specific work',
              body: ['The technician should identify the pest and apply a suitable approved method to relevant areas if treatment is warranted.'],
              more: { label: 'What this involves', text: ['A flea treatment is not the same thing as a termite, rodent or general-pest treatment.'] }
            },
            {
              title: 'Keep clear records', body: ['Confirm the work performed, date, areas and any re-entry instructions.'],
              more: { label: 'What this involves', text: ['Ask in advance what invoice or service document will be available for the rental agent.'] }
            }
          ],
          numbered: true
        }
      ]
    },
    {
      id: 'pricing', title: 'End-of-Lease Pest Control Pricing Melbourne',
      blocks: [
        {
          type: 'panel', title: 'Personalised service quote',
          body: [
            'Share your property manager’s pest treatment request and key handover date so we can confirm the appropriate service and quote.',
            ['Requested treatment type', 'Size and condition of the rental', 'Access and key-handover timing', 'Any confirmed infestation'],
            'Pricing depends on the requested service, property size, access and handover timing.',
            '**What will the quote include?** We explain the proposed work, total amount payable, whether GST applies and any preparation requirements.',
            '**What about follow-up?** Any recommended follow-up and its cost will be explained in your proposed quote.',
            '**Service scope** We will confirm the requested service documentation and timing before booking.',
            'Your price depends on the property, infestation and treatment required and is confirmed before booking.'
          ],
          actions: [{ label: 'Get a Free Quote', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }]
        }
      ]
    },
    {
      blocks: [
        {
          type: 'panel', tone: 'dark', title: 'Need help with end-of-lease pests?',
          body: ['Discuss your property and request a personalised quote.'],
          actions: [{ label: 'Call 0406 161 308', href: 'tel:+61406161308' }, { label: 'Get a free quote', href: '#quote' }]
        }
      ]
    },
    {
      id: 'commercial', title: 'End-of-lease pest control for Melbourne businesses',
      blocks: [
        { type: 'text', text: 'Pest treatment enquiries for property managers, real estate agencies and commercial tenancies' },
        {
          type: 'text',
          text: 'Vacant property handovers can require coordinated access, cleaning and pest treatment. The appropriate scope depends on the property\'s condition and the service requested.'
        },
        {
          type: 'text',
          text: 'Share the property manager\'s requirements, pest concern and handover date. We can confirm proposed work, timing and documentation before booking.'
        },
        { type: 'actions', links: [{ label: 'Discuss your premises', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }] },
        {
          type: 'cards',
          cards: [
            {
              title: 'Real estate agencies and property managers',
              body: ['Coordinate treatment requests, property access and service documentation.']
            },
            {
              title: 'Commercial tenants and landlords',
              body: ['Discuss agreed scope for offices, retail premises and commercial tenancy handovers.']
            },
            { title: 'Rental and managed accommodation', body: ['Arrange access around occupant departures and cleaning schedules.'] },
            { title: 'Multiple-property enquiries', body: ['Discuss individual property requirements and scheduling for a portfolio of premises.'] },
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
      id: 'preparation', title: 'Prepare for move-out pest treatment.',
      blocks: [
        { type: 'text', text: 'Confirm the requested treatment and coordinate access around your move and cleaning appointments.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'Before the visit',
              body: [
                [
                  'Check the rental agreement and obtain the agent\'s exact requirements.',
                  'Arrange access and remove personal belongings as agreed.',
                  'Complete cleaning steps before treatment if instructed.',
                  'Advise whether pets lived at the property and any known pest activity.'
                ]
              ]
            },
            {
              title: 'After the visit',
              body: [
                [
                  'Keep the service documentation for your records.',
                  'Follow any ventilation and re-entry instructions.',
                  'Tell the agent exactly what service was performed.',
                  'Discuss any additional treatment request before booking more work.'
                ]
              ]
            }
          ]
        },
        {
          type: 'panel', title: 'Avoid recurring pests during tenancy.',
          body: [
            [
              '**Keep pet resting areas clean:** Keep pet bedding and carpets clean during tenancy.',
              '**Report pest activity during tenancy:** Treat pets for fleas on veterinary advice where needed.',
              '**Store food and remove waste:** Report persistent pest activity early.',
              '**Keep treatment records:** Confirm lease-specific requirements well before moving day.'
            ]
          ]
        }
      ]
    },
    {
      id: 'species', title: 'Understand your end-of-lease pest treatment requirements',
      blocks: [
        { type: 'text', text: 'The pest type, timing and source of the requirement change the work.' },
        {
          type: 'cards',
          cards: [
            { title: 'Written lease or agent request', body: ['Check the exact language and which pests or rooms must be addressed.'] },
            { title: 'Pet-related flea concerns', body: ['Flea treatment may be relevant where there is evidence or responsibility linked to pets.'] },
            {
              title: 'Existing pest activity',
              body: ['Ant, rodent or cockroach infestations may need identification rather than an unspecified \'general spray\'.']
            },
            {
              title: 'Cleaning and handover timing',
              body: ['Treatments may require cleared access, ventilation and waiting periods before keys are returned.']
            }
          ]
        }
      ]
    },
    {
      title: 'What your agent\'s request actually means.',
      blocks: [
        {
          type: 'text',
          text: 'Use the property manager’s written requirements and any evidence of pest activity to help establish the appropriate scope.'
        },
        {
          type: 'cards',
          cards: [
            {
              title: 'Pet ownership alone',
              body: ['Having had a pet does not automatically settle responsibility for pest treatment in every Victorian tenancy.']
            },
            { title: 'Known flea infestation', body: ['Evidence of fleas may require a targeted environmental plan.'] },
            { title: 'Existing structural pests', body: ['Rodents entering through unrepaired building gaps may be a property issue.'] },
            { title: 'Key-handover timing', body: ['Treatment scheduling and documentation should be agreed with the agent.'] }
          ]
        }
      ]
    },
    {
      title: 'Why DIY end-of-lease pest treatments may not be enough',
      blocks: [
        {
          type: 'text',
          text: 'A household spray may not address an established infestation or provide the service documentation requested by a property manager. Confirm actual treatment requirements before paying for work.'
        },
        { type: 'subheading', text: 'Avoid paying for the wrong treatment.' },
        {
          type: 'text',
          text: 'A clear end-of-lease quote should match the requested work rather than assume every rental requires the same treatment.'
        },
        { type: 'text', text: 'Contact us to discuss an appropriate plan and the proposed scope for your property.' },
        {
          type: 'cards',
          cards: [
            { title: 'Verify the obligation', body: ['The terms and cause of infestation can matter under Victorian rental law.'] },
            { title: 'Specify the actual pest', body: ['Flea treatment differs from other end-of-lease services.'] },
            { title: 'Schedule correctly', body: ['Cleaning and handover timing may affect the treatment.'] },
            { title: 'Keep documentation', body: ['Know which service record will be supplied before booking.'] }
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
          text: 'Reference: [official or specialist guidance](https://www.consumer.vic.gov.au/housing/renting/repairs-alterations-safety-and-pets/pests-infestations-and-mould).'
        },
        {
          type: 'faqs',
          items: [
            {
              question: 'How much does end-of-lease pest control cost in Melbourne?',
              answer: ['Your price depends on the property, infestation and treatment required and is confirmed before booking. Pricing depends on the requested service, property size, access and handover timing. We confirm the scope and price before booking.']
            },
            {
              question: 'Is pest control always compulsory when moving out in Victoria?',
              answer: ['No. Consumer Affairs Victoria explains that responsibility depends on the agreement and circumstances, including what contributed to the problem.']
            },
            {
              question: 'Do tenants with pets always need flea treatment?',
              answer: ['Not as a universal legal rule. Check the rental agreement, circumstances and the agent\'s request.']
            },
            {
              question: 'Should I arrange treatment before carpet cleaning?',
              answer: ['The appropriate sequence depends on the specific service. Ask for preparation advice before scheduling.']
            },
            {
              question: 'Will my real estate agent receive a certificate?',
              answer: ['Ask in advance what invoice, service record or report can be provided and whether it meets the agent\'s expectations.']
            },
            {
              question: 'What if pests were there when I moved in?',
              answer: ['The cause and timing may affect who is responsible; consult Consumer Affairs Victoria or tenancy advice.']
            },
            {
              question: 'Can I book a general spray just in case?',
              answer: ['A pest-specific assessment is preferable. There is no reason to imply every tenancy needs the same pesticide service.']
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
      title: 'Professional end-of-lease pest control across Melbourne',
      blocks: [
        {
          type: 'text',
          text: 'We provide residential and commercial end-of-lease pest control throughout metropolitan Melbourne. Choose your suburb to explore local pest control services.'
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
    title: 'Request an End-of-Lease Pest Control Quote',
    text: ['Send us the property manager’s written request, your suburb, property size and expected key-handover date so we can discuss a suitable booking.'],
    small: ['Personalised quotes · Metropolitan Melbourne', 'Appointments and service scope subject to confirmation.'],
    asideTitle: 'Tell us about your pest problem.',
    aside: [
      'We will discuss your site, explain the next step and confirm the proposed quote before any work.',
      'Use the form on this page or call us directly.'
    ],
    formTitle: 'Request your pest control quote.', formText: 'Leave your details and we’ll contact you to discuss your enquiry.',
    formCall: 'Prefer to talk? [Call 0406 161 308](tel:+61406161308)',
    formPrivacy: 'We use your details to respond to your enquiry. Read our [privacy information](/content/privacy-policy).',
    service: 'End-of-Lease Pest Control'
  },
  related: [
    { label: 'Flea and tick control', href: '/services/flea-control' },
    { label: 'Residential pest control', href: '/services/residential-pest-control' },
    { label: 'Contact', href: '/contact' }
  ]
};
