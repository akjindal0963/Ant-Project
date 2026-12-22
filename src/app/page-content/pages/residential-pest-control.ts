import { PageContent } from '../page-content.model';

export const page: PageContent = {
  pageNumber: 4, label: 'Residential Pest Control', title: 'Residential pest control Melbourne',
  seoTitle: 'Residential pest control Melbourne | A1 Termite & Pest Control',
  metaDescription: 'Targeted pest treatments for Melbourne houses, apartments and rental properties.',
  hero: {
    lead: 'Targeted pest treatments for Melbourne houses, apartments and rental properties.',
    text: 'Request a personalised quote with clear treatment scope and upfront pricing.'
  },
  sections: [
    {
      title: 'Residential properties we service',
      blocks: [
        {
          type: 'text',
          text: 'Every home is different. We tailor the proposed pest treatment to your property layout, pest activity and the people living there.'
        },
        {
          type: 'cards',
          cards: [
            { title: 'Houses and family homes', body: ['Targeted pest control for indoor living areas, kitchens, garages, roof spaces and gardens.'] },
            { title: 'Townhouses and duplexes', body: ['Treatment planned around adjoining homes, shared boundaries and outdoor access.'] },
            {
              title: 'Apartments and units',
              body: ['Pest assessment with consideration for shared walls, common access and building management requirements.']
            },
            {
              title: 'Rental and investment properties',
              body: ['Support for tenants, landlords and property managers, with treatment scope and access agreed before the visit.']
            },
            {
              title: 'New homes and move-in properties',
              body: ['Assess existing pest activity and potential entry points before or shortly after moving into your home.']
            },
            {
              title: 'Shared homes and residential accommodation',
              body: ['Discuss pest concerns, occupant access and coordination for shared living areas and common facilities.']
            }
          ],
          columns: 3
        },
        { type: 'actions', links: [{ label: 'Get a free quote', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }] }
      ]
    },
    {
      title: 'Residential pest control services',
      blocks: [
        {
          type: 'text',
          text: 'Find the right treatment for your home. Explore the service categories below for detailed information, preparation and prevention advice.'
        },
        {
          type: 'group', label: 'Everyday pest control', title: 'General household pests',
          text: 'Common household pest activity in kitchens, bathrooms, living areas and around your home.',
          links: [
            { label: 'General pest control', href: '/services/general-pest-control', text: 'Targeted treatment for selected common household pests.' },
            { label: 'Ant control', href: '/services/ant-control', text: 'Recurring ant trails, nesting activity and prevention.' },
            {
              label: 'Cockroach control', href: '/services/cockroach-control',
              text: 'Species-specific treatment for cupboards, appliances and drains.'
            },
            { label: 'Spider control', href: '/services/spider-control', text: 'Target sheltered areas, entrances and outdoor spaces.' },
            {
              label: 'Silverfish control', href: '/services/silverfish-control',
              text: 'Manage activity in damp rooms, cupboards and stored materials.'
            },
            { label: 'Millipede control', href: '/services/millipede-control', text: 'Address recurring activity, moisture and entry points.' }
          ]
        },
        {
          type: 'group', label: 'Protect your property', title: 'Rodents and timber pests',
          text: 'Assess pest activity that can affect roof spaces, stored goods or timber, with a clearly defined treatment scope.',
          links: [
            { label: 'Rat and mouse control', href: '/services/rodent-control', text: 'Assess activity, likely access points and suitable control.' },
            {
              label: 'Termite inspections', href: '/services/termite-inspections',
              text: 'Assess accessible areas for signs of timber pest activity.'
            },
            { label: 'Termite treatment', href: '/services/termite-treatment', text: 'Treatment options based on findings and property conditions.' },
            { label: 'Termite prevention', href: '/services/termite-prevention', text: 'Management options and ongoing inspection advice.' },
            {
              label: 'Pre-purchase timber pest inspection', href: '/services/pre-purchase-inspection',
              text: 'Confirm specialist availability, inspection scope and reporting before booking.'
            }
          ]
        },
        {
          type: 'group', label: 'Pest-specific solutions', title: 'Specialist indoor treatments',
          text: 'These pests may require dedicated preparation, monitoring or additional visits.',
          links: [
            { label: 'Bed bug treatment', href: '/services/bed-bug-control', text: 'Identification, room preparation and treatment planning.' },
            { label: 'Fleas and ticks', href: '/services/flea-control', text: 'Environmental treatment and pet-care coordination.' },
            { label: 'Carpet beetles', href: '/services/carpet-beetle-control', text: 'Identify activity in carpets, wardrobes and stored clothing.' },
            {
              label: 'End-of-lease pest control', href: '/services/end-of-lease-pest-control',
              text: 'Discuss rental handover and applicable treatment requirements.'
            }
          ]
        },
        {
          type: 'group', label: 'Home and garden', title: 'Outdoor and specialist enquiries',
          text: 'Get advice about activity around outdoor spaces and roof areas. Specialist availability and applicable restrictions are confirmed before booking.',
          links: [
            { label: 'Wasp nest management', href: '/services/wasp-control', text: 'Assessment of nests around eaves and outdoor areas.' },
            { label: 'Bee swarms and colonies', href: '/services/bee-management', text: 'Identification and specialist referral where appropriate.' },
            {
              label: 'Possums in roof spaces', href: '/services/possum-management',
              text: 'Lawful management enquiries and referral where appropriate.'
            },
            {
              label: 'Mealybugs on plants', href: '/services/mealybug-control',
              text: 'Plant pest identification and specialist advice where appropriate.'
            }
          ]
        },
        { type: 'text', text: '**Not sure which pest you have?** Tell us what you have noticed and we can help determine the next step.' },
        { type: 'actions', links: [{ label: 'Get a free quote', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }] }
      ]
    },
    {
      title: 'Helpful advice before booking',
      blocks: [
        { type: 'text', text: 'Understand pricing, preparation and ongoing protection.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'Preparation', body: ['Review practical advice before a treatment visit.'],
              links: [{ label: 'Preparation guide', href: '/content/prepare-for-pest-control' }]
            },
            {
              title: 'Pricing', body: ['Understand how the service scope affects your quote.'],
              links: [{ label: 'Cost guide', href: '/content/pest-control-cost-guide' }]
            },
            {
              title: 'Ongoing protection', body: ['Consider a preventative plan based on property conditions.'],
              links: [
                { label: 'Treatment frequency', href: '/content/how-often-pest-control' },
                { label: 'Protection plans', href: '/content/pest-protection-plans' }
              ]
            }
          ],
          columns: 3
        }
      ]
    },
    {
      title: 'Preparing for your pest control visit',
      blocks: [
        { type: 'text', text: 'Preparation and re-entry instructions depend on the pest, treatment and product used.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'Before your visit',
              body: ['Let us know where you have seen pests, whether previous treatment has been attempted and whether children, pets or aquariums are present.']
            },
            {
              title: 'During treatment',
              body: ['We explain which areas need access, any temporary restrictions and what you need to move or protect.']
            },
            {
              title: 'After treatment',
              body: ['Follow the specific re-entry, cleaning and monitoring instructions provided. Contact us if you have questions about continuing activity.']
            }
          ],
          columns: 3
        }
      ]
    },
    {
      title: 'Our residential pest control process',
      blocks: [
        {
          type: 'text',
          text: 'From your first enquiry to treatment and aftercare, we make the process straightforward so you know what is happening at each stage.'
        },
        {
          type: 'cards',
          cards: [
            {
              title: 'Inspection and assessment',
              body: ['We start by understanding where pests are appearing, likely entry points, previous treatments and property conditions. This helps us identify the appropriate next step.']
            },
            {
              title: 'Treatment plan and clear quote',
              body: ['We explain the proposed treatment, which areas and pests are included, preparation requirements and the price before work begins.']
            },
            {
              title: 'Targeted treatment',
              body: ['We carry out the agreed treatment, taking account of the property, access and product-specific precautions for occupants and pets.']
            },
            {
              title: 'Aftercare and prevention',
              body: ['We provide practical guidance to reduce recurring activity, explain what to expect after treatment and discuss monitoring or further visits where required.']
            }
          ],
          numbered: true
        },
        { type: 'actions', links: [{ label: 'Get a free quote', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }] }
      ]
    },
    {
      title: 'Clear residential pest control pricing',
      blocks: [
        {
          type: 'text',
          text: 'We explain the proposed service and price before you book. Your final quote depends on the treatment required, property size, access and the extent of pest activity.'
        },
        {
          type: 'list',
          items: [
            'General pest treatments with an agreed scope and clear inclusions.',
            'Termites, rodents, bed bugs and other specialist treatments are quoted individually.',
            'Any additional visits or follow-up arrangements are explained before work proceeds.'
          ]
        },
        { type: 'links', links: [{ label: 'View our pest control pricing guide', href: '/pricing' }] },
        {
          type: 'panel', label: 'Selected general pest treatments from', price: '$180',
          body: ['Personalised pricing based on your home and pest problem.'],
          actions: [{ label: 'Get a free quote', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }]
        }
      ]
    },
    {
      title: 'Ongoing pest protection for your property',
      blocks: [
        {
          type: 'text',
          text: 'Interested in regular pest protection rather than waiting for the next infestation? Ask about a plan tailored to your property.'
        },
        {
          type: 'cards',
          cards: [
            { title: 'One-off pest treatment', body: ['A targeted visit to assess and address the pest activity you are experiencing.'] },
            {
              title: 'Preventative pest protection',
              body: ['Discuss periodic inspections, treatment options and practical prevention advice based on your property and pest risks.']
            },
            {
              title: 'Annual protection enquiry',
              body: ['Ask about an ongoing arrangement. Frequency, inclusions, follow-up terms and pricing are confirmed in your personalised quote.']
            }
          ],
          columns: 3
        },
        {
          type: 'actions',
          links: [{ label: 'Enquire about a protection plan', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }]
        }
      ]
    },
    {
      title: 'Professional credentials',
      blocks: [
        { type: 'text', text: 'Ask our team for relevant business and service credentials before booking.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'Pest control licence',
              body: ['Contact us to discuss licence requirements and the documentation applicable to your proposed service.']
            },
            { title: 'Australian Business Number', body: ['Business registration details will be confirmed before launch.'] },
            { title: 'Insurance', body: ['Contact us to discuss insurance documentation required for your site onboarding.'] }
          ],
          columns: 3
        }
      ]
    },
    {
      title: 'Our commitment to your property',
      blocks: [
        { type: 'text', text: 'Clear communication and an agreed treatment plan are at the centre of our service.' },
        {
          type: 'cards',
          cards: [
            { title: 'Upfront Pricing', body: ['We confirm the treatment inclusions, price and relevant preparation before proceeding.'] },
            {
              title: 'Family & Pet-Conscious Treatments',
              body: ['We discuss children, pets, sensitive areas and access needs when selecting suitable treatments.']
            },
            {
              title: 'Prevention & Follow-up Support',
              body: ['We explain prevention advice and any recommended monitoring or further visits. Follow-up inclusions depend on your agreed quote.']
            }
          ],
          columns: 3
        },
        {
          type: 'actions',
          links: [{ label: 'Get a personalised pest control quote', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }]
        }
      ]
    },
    {
      title: 'Customer feedback',
      blocks: [
        { type: 'text', text: 'Have we carried out work at your property? We welcome feedback about your experience.' },
        { type: 'actions', links: [{ label: 'Speak with our team', href: 'tel:+61406161308' }] }
      ]
    },
    {
      title: 'Residential pest control FAQs',
      blocks: [
        { type: 'text', text: 'Helpful answers about treatments, pricing, preparation and pest protection for your home.' },
        {
          type: 'faqs',
          items: [
            {
              question: 'How much does pest control cost?',
              answer: ['Selected general pest treatments start from $180. Pricing depends on the pest, property size, activity, access and treatment required. Specialist services are quoted separately.']
            },
            {
              question: 'Do you offer residential and commercial pest control?',
              answer: ['Yes. Tell us about your home or business, pest concerns, access and any site-specific requirements.']
            },
            {
              question: 'Can I book same-day service?',
              answer: ['Same-day, after-hours and weekend appointments may be available, subject to scheduling and treatment requirements.']
            },
            {
              question: 'Do I need to leave the property?',
              answer: ['Access restrictions depend on the product and treatment. We explain preparation and re-entry requirements before work.']
            },
            {
              question: 'What about children and pets?',
              answer: ['Tell us about children, pets, aquariums and other sensitive areas before treatment. Follow the specific safety instructions provided.']
            },
            {
              question: 'Will one treatment be enough?',
              answer: ['Some pests require follow-up visits, monitoring or repeat treatments. We explain the expected approach before booking.']
            },
            {
              question: 'Do you provide ongoing commercial pest management?',
              answer: ['We can discuss scheduled inspections, monitoring, treatment and reporting based on the needs of your premises.']
            },
            {
              question: 'Do you cover my suburb?',
              answer: [
                'We serve metropolitan Melbourne. Use the suburb checker or request a quote to confirm availability.',
                '[Search your suburb](#suburb-checker)'
              ]
            },
            {
              question: 'Can you help with termites?',
              answer: ['We can discuss timber pest inspections, treatment and prevention options based on the property and findings.']
            },
            {
              question: 'What if I cannot identify the pest?',
              answer: ['Describe what you have seen and where it occurs. An inspection may be required before recommending treatment.']
            }
          ]
        },
        {
          type: 'panel', title: 'Have a question?', body: ['Speak with our team or request a personalised quote for your property.'],
          actions: [{ label: 'Get a free quote', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }]
        }
      ]
    },
    {
      title: 'Professional pest control across Melbourne',
      blocks: [
        {
          type: 'text',
          text: 'We provide residential and commercial pest control throughout metropolitan Melbourne, subject to service availability.'
        },
        { type: 'areas' },
        { type: 'links', links: [{ label: 'View all service areas', href: '/content/service-areas' }] }
      ]
    },
    { blocks: [{ type: 'suburb-checker' }] }
  ],
  quote: {
    title: 'Ready to protect your home from unwanted pests?',
    text: ['Whether you need a one-off treatment or ongoing pest protection, tell us about your property and pest concerns. We can help you understand the next step and provide a personalised quote.'],
    formTitle: 'Request a free quote', formText: 'Tell us about your property and pest concerns.',
    formPrivacy: 'Read our [privacy information](/content/privacy-policy).', service: 'Residential Pest Control'
  },
  related: [{ label: 'Household pest services', href: '/services' }, { label: 'End-of-lease service', href: '/services/end-of-lease-pest-control' }]
};
