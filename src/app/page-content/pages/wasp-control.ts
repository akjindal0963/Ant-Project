import { PageContent } from '../page-content.model';

export const page: PageContent = {
  pageNumber: 12, label: 'Wasp Control', title: 'Wasp Control & Nest Management in Melbourne',
  seoTitle: 'Wasp Control & Nest Management Melbourne | A1 Termite & Pest Control',
  metaDescription: 'Wasp control in Melbourne. Species and nest assessment, targeted professional management and safe-access planning.',
  hero: {
    lead: 'Wasp nest near your home or business?',
    text: 'Wasps can become defensive around an active nest. Keep people and pets clear while we assess the likely species, location and safe treatment options.',
    price: {
      label: 'Treatment pricing', value: 'Personalised quote',
      note: 'Your quote depends on the pest, property, infestation and agreed treatment scope.'
    },
    points: ['Melbourne property enquiries', 'Clear personalised quotes'], call: 'Call now · 0406 161 308'
  },
  sections: [
    {
      title: 'Why choose A1 for wasp management?',
      blocks: [
        {
          type: 'cards',
          cards: [
            { title: 'Licensed Local Technicians', body: ['Professional pest control across Melbourne.'] },
            { title: 'Targeted Nest Assessment', body: ['Assess the nest location and access requirements.'] },
            { title: 'Upfront Pricing', body: ['Scope and price agreed before work.'] },
            { title: 'Precautions & Aftercare', body: ['Discuss precautions and follow-up if needed.'] }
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
      title: 'Identify wasp activity at the source',
      blocks: [
        { type: 'text', text: '**European wasps and paper wasps need identification first.**' },
        {
          type: 'text',
          text: 'European wasps are established in Victoria and can nest underground, in retaining walls or in building cavities. They forage around food and drink and may sting repeatedly when disturbed. Australian paper wasps often build visible suspended combs under eaves and sheltered surfaces.'
        },
        {
          type: 'text',
          text: 'A wasp flying through the garden does not necessarily mean the nest is on your property. The priority is to identify the species, establish whether there is an active nest and assess access without provoking a swarm.'
        },
        { type: 'text', text: 'Discuss your specific property, access and treatment requirements before booking any work.' }
      ]
    },
    {
      title: 'Why a Wasp Nest Should Not Be Disturbed',
      blocks: [
        {
          type: 'cards',
          cards: [
            { title: 'Defensive behaviour', body: ['Disturbing a nest can provoke multiple stings, particularly with European wasps.'] },
            { title: 'High-contact locations', body: ['Nests near doors, play areas and pathways increase the chance of accidental contact.'] },
            {
              title: 'Concealed nests',
              body: ['Wasps may enter ground cavities, roof spaces or other sheltered locations where the nest is not visible.']
            },
            { title: 'Species matters', body: ['Bees and native wasps can be mistaken for pest wasps; identification guides the response.'] }
          ]
        },
        { type: 'actions', links: [{ label: 'Get a Free Quote', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }] }
      ]
    },
    {
      id: 'methods', title: 'Our Wasp Control Methods',
      blocks: [
        {
          type: 'cards',
          cards: [
            { title: 'Nest and species assessment', body: ['Identify the likely insect and assess the nest location and surrounding contact risks.'] },
            {
              title: 'Targeted nest management',
              body: ['Where indicated, use professional registered treatments selected for the species and nest location.']
            },
            {
              title: 'Safe access planning',
              body: ['Consider height, building cavities, occupants and surrounding public areas before agreeing the work.']
            },
            {
              title: 'Follow-up precautions',
              body: ['Explain how long to keep clear, what activity to expect and whether further assessment or nest removal is needed.']
            }
          ]
        }
      ]
    },
    {
      id: 'process', title: 'Wasp Control & Nest Management Process – What’s Included',
      blocks: [
        { type: 'text', text: 'A suitable nest assessment is more important than indiscriminately spraying foraging wasps.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'Identify the species and nest location',
              body: ['Assess whether activity involves European wasps, paper wasps or another insect.'],
              more: {
                label: 'What this involves',
                text: ['European wasps may nest in ground cavities and some building voids, and may forage away from the nest.']
              }
            },
            {
              title: 'Plan access and safety',
              body: ['Consider height, neighbours, children, pets, building cavities and proximity to public entrances.'],
              more: { label: 'What this involves', text: ['Do not hose, burn or block a nest; provoking the insects can lead to multiple stings.'] }
            },
            {
              title: 'Use an appropriate nest-management method',
              body: ['Where authorised and suitable, professional nest control uses a product registered for the location and pest.'],
              more: { label: 'What this involves', text: ['The scope may differ for inaccessible cavities or nests requiring a specialist access plan.'] }
            },
            {
              title: 'Confirm follow-up precautions',
              body: ['Explain the expected activity period and whether physical nest removal is included.'],
              more: { label: 'What this involves', text: ['Do not approach or seal an entrance until advised that activity has ceased.'] }
            }
          ],
          numbered: true
        }
      ]
    },
    {
      id: 'pricing', title: 'Wasp Control & Nest Management Pricing Melbourne',
      blocks: [
        {
          type: 'panel', title: 'Personalised service quote',
          body: [
            'Describe where wasps are gathering or entering a structure. We will discuss safe assessment and the proposed treatment scope.',
            ['Species and nest location', 'Height and safe access', 'Number of nests or affected areas', 'Follow-up and specialist access needs'],
            'Pricing depends on the species, nest location, safe access and treatment requirements.',
            '**What will the quote include?** We explain the proposed work, total amount payable, whether GST applies and any preparation requirements.',
            '**What about follow-up?** Any recommended follow-up and its cost will be explained in your proposed quote.',
            '**Service scope** Physical nest removal and any follow-up are confirmed separately where appropriate.',
            'Your price depends on the property, infestation and treatment required and is confirmed before booking.'
          ],
          actions: [{ label: 'Get a Free Quote', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }]
        }
      ]
    },
    {
      blocks: [
        {
          type: 'panel', tone: 'dark', title: 'Need help with wasps?',
          body: ['Discuss your property and request a personalised quote.'],
          actions: [{ label: 'Call 0406 161 308', href: 'tel:+61406161308' }, { label: 'Get a free quote', href: '#quote' }]
        }
      ]
    },
    {
      id: 'commercial', title: 'Wasp control for Melbourne businesses',
      blocks: [
        { type: 'text', text: 'Nest assessment and management enquiries for commercial premises and public-facing facilities' },
        {
          type: 'text',
          text: 'Wasp nests near doorways, outdoor dining or high-traffic areas can present a sting risk. Species identification and safe access are important before selecting a response.'
        },
        {
          type: 'text',
          text: 'We discuss where activity is occurring and appropriate nest-management options, subject to safe access and confirmed specialist availability where required.'
        },
        { type: 'actions', links: [{ label: 'Discuss your premises', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }] },
        {
          type: 'cards',
          cards: [
            {
              title: 'Restaurants, cafes and outdoor venues',
              body: ['Keep customers away from suspected active nests near dining areas, bins or entrances.']
            },
            {
              title: 'Offices, retail stores and warehouses',
              body: ['Report activity around rooflines, loading bays and wall openings without disturbing nests.']
            },
            {
              title: 'Schools and childcare centres',
              body: ['Restrict access to affected outdoor areas and coordinate assessment around occupancy.']
            },
            {
              title: 'Follow-up and prevention',
              body: ['Discuss post-treatment precautions, monitoring and any appropriate nest removal or prevention work.']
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
      id: 'preparation', title: 'Keep people clear of an active nest.',
      blocks: [
        { type: 'text', text: 'Keep people and pets away from the nest and do not block or disturb active access points.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'Before the visit',
              body: [
                [
                  'Keep people and pets away from the nest.',
                  'Do not hose, burn, strike or block the nest.',
                  'Close nearby windows if wasps are entering.',
                  'Tell us about severe sting allergies on site.'
                ]
              ]
            },
            {
              title: 'After the visit',
              body: [
                [
                  'Respect any temporary exclusion area.',
                  'Do not handle the nest until activity has ceased and advice permits.',
                  'Keep food waste and sugary drinks covered outdoors.',
                  'Report continued activity after the timeframe advised.'
                ]
              ]
            }
          ]
        },
        {
          type: 'panel', title: 'Discourage wasps around outdoor meals.',
          body: [
            [
              '**Keep outdoor bins closed:** Keep outdoor bins closed and clean.',
              '**Cover food during outdoor meals:** Cover food and drinks at outdoor gatherings.',
              '**Check sheltered areas from a distance:** Inspect sheltered areas for early nest development.',
              '**Report recurring flight paths:** Seek professional identification before disturbing a nest.'
            ]
          ]
        }
      ]
    },
    {
      id: 'species', title: 'Know the wasps around your property',
      blocks: [
        { type: 'text', text: 'Photograph from a safe distance; do not probe or block an active nest.' },
        {
          type: 'cards',
          cards: [
            { title: 'European wasps', body: ['Yellow-and-black wasps often associated with outdoor food and concealed ground or building nests.'] },
            { title: 'Paper wasps', body: ['Slender wasps that may build exposed paper-like combs under eaves and sheltered structures.'] },
            { title: 'One busy entry point', body: ['Repeated flights into a soil opening or wall gap may indicate an occupied nest.'] },
            { title: 'Bee or wasp?', body: ['Honey bees and wasps differ in biology and the appropriate removal options; confirmation matters.'] }
          ]
        }
      ]
    },
    {
      title: 'Reading the wasp activity safely.',
      blocks: [
        { type: 'text', text: 'Repeated flight into a particular opening can indicate a nest; observe only from a safe distance.' },
        {
          type: 'cards',
          cards: [
            { title: 'Flight into a ground hole', body: ['Repeated traffic may indicate a concealed European wasp nest.'] },
            { title: 'Paper comb beneath eaves', body: ['Some paper wasps build visible combs in sheltered positions.'] },
            { title: 'Wasps around food', body: ['Foraging European wasps may be a distance from the actual nest.'] },
            { title: 'Bee lookalikes', body: ['Honeybees need different specialist handling and must be identified before action.'] }
          ]
        }
      ]
    },
    {
      title: 'Why DIY wasp removal can be unsafe',
      blocks: [
        {
          type: 'text',
          text: 'Disturbing an active nest may provoke stings. Spraying individual foraging wasps does not necessarily address the nest. Seek appropriate professional assessment and keep people and pets clear.'
        },
        { type: 'subheading', text: 'A nest-focused response is safer.' },
        { type: 'text', text: 'A nest-focused plan starts with identification and safe access rather than spraying individual foraging wasps.' },
        { type: 'text', text: 'Contact us to discuss an appropriate plan and the proposed scope for your property.' },
        {
          type: 'cards',
          cards: [
            { title: 'Species identification', body: ['Not every yellow flying insect is a European wasp.'] },
            { title: 'Precise location', body: ['Foragers can be distant from their nest.'] },
            { title: 'Access planning', body: ['Ground holes, roof voids and high eaves pose different risks.'] },
            { title: 'No unsafe promises', body: ['Nest removal and treatment scope should be agreed before work.'] }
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
          text: 'Reference: [official or specialist guidance](https://www.health.vic.gov.au/environmental-health/european-wasps-pest-control).'
        },
        {
          type: 'faqs',
          items: [
            {
              question: 'How much does wasp control cost in Melbourne?',
              answer: ['Your price depends on the property, infestation and treatment required and is confirmed before booking. Pricing depends on the species, nest location, safe access and treatment requirements. We confirm the scope and price before booking.']
            },
            {
              question: 'Can European wasps sting more than once?',
              answer: ['Yes. European wasps can sting repeatedly, particularly if a nest is disturbed.']
            },
            {
              question: 'Should I block the wall opening?',
              answer: ['Not while the nest is active. Blocking it may redirect wasps into other building areas.']
            },
            {
              question: 'Are paper wasps the same as European wasps?',
              answer: ['No. Species identification helps determine behaviour and management.']
            },
            {
              question: 'Will you remove the physical nest afterward?',
              answer: ['The quote should specify whether access permits nest removal or only an appropriate treatment.']
            },
            {
              question: 'What if someone develops breathing difficulty after a sting?',
              answer: ['Call 000 for suspected anaphylaxis and follow emergency first-aid instructions.']
            },
            {
              question: 'What if the insects are bees?',
              answer: ['Bees often require beekeeper advice or collection rather than wasp nest treatment.']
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
      title: 'Professional wasp control & nest management across Melbourne',
      blocks: [
        {
          type: 'text',
          text: 'We provide residential and commercial wasp control & nest management throughout metropolitan Melbourne. Choose your suburb to explore local pest control services.'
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
    title: 'Request a Wasp Control & Nest Management Quote',
    text: ['Tell us where wasps are entering or gathering and whether the nest is near a doorway, roof or ground opening. Do not approach the nest.'],
    small: ['Personalised quotes · Metropolitan Melbourne', 'Appointments and service scope subject to confirmation.'],
    asideTitle: 'Tell us about your pest problem.',
    aside: [
      'We will discuss your site, explain the next step and confirm the proposed quote before any work.',
      'Use the form on this page or call us directly.'
    ],
    formTitle: 'Request your pest control quote.', formText: 'Leave your details and we’ll contact you to discuss your enquiry.',
    formCall: 'Prefer to talk? [Call 0406 161 308](tel:+61406161308)',
    formPrivacy: 'We use your details to respond to your enquiry. Read our [privacy information](/content/privacy-policy).',
    service: 'Wasp Control'
  },
  related: [{ label: 'Bee management', href: '/services/bee-management' }, { label: 'Contact', href: '/contact' }]
};
