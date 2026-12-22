import { PageContent } from '../page-content.model';

export const page: PageContent = {
  pageNumber: 18, label: 'Mealybug Management', title: 'Mealybug Management in Melbourne',
  seoTitle: 'Mealybug Management Melbourne | A1 Termite & Pest Control',
  metaDescription: 'Mealybug management enquiries in Melbourne. Plant identification and horticultural treatment or specialist referral options subject to confirmation.',
  hero: {
    lead: 'White cottony pests on your plants?',
    text: 'Mealybugs feed on plant sap and can spread between plants. Share details of the affected plants so we can discuss the right horticultural assessment or specialist referral.',
    price: { label: 'Specialist service', value: 'Personalised quote', note: 'Pricing depends on the assessment, property and agreed treatment scope.' },
    points: ['Melbourne property enquiries', 'Clear personalised quotes'],
    note: '**Specialist information only.** Direct service availability, qualifications and referrals must be confirmed before booking.',
    call: 'Call now · 0406 161 308'
  },
  sections: [
    {
      title: 'Why choose A1 for mealybug management?',
      blocks: [
        {
          type: 'cards',
          cards: [
            { title: 'Melbourne-Based Service', body: ['Local advice for homes and businesses.'] },
            { title: 'Plant-Specific Assessment', body: ['Investigate affected plants and visible activity.'] },
            { title: 'Upfront Pricing', body: ['Scope and price agreed before work.'] },
            { title: 'Prevention & Aftercare', body: ['Discuss suitable options and recurring activity.'] }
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
      title: 'Identify mealybugs at the source',
      blocks: [
        { type: 'text', text: '**Mealybugs are plant pests, not household biting insects.**' },
        {
          type: 'text',
          text: 'Mealybugs are sap-feeding insects found on ornamental plants and many horticultural hosts. They often cluster at leaf joints and protected stems and produce honeydew, a sticky substance that can support sooty mould. Ants may also tend honeydew-producing mealybugs.'
        },
        {
          type: 'text',
          text: 'This is primarily a horticultural and plant-care issue. The first steps are identifying the plant and pest, isolating affected pot plants where feasible and choosing a plant-appropriate response. A1 should not advertise a direct horticultural service until the appropriate scope is confirmed.'
        },
        {
          type: 'text',
          text: '**Specialist enquiry:** Please confirm availability and appropriate qualifications before booking. This page does not promise direct specialist work.'
        }
      ]
    },
    {
      title: 'Why Plant Pest Activity Needs Attention',
      blocks: [
        {
          type: 'cards',
          cards: [
            { title: 'Plant decline', body: ['Large infestations can weaken affected plants as insects feed on sap.'] },
            { title: 'Sticky deposits', body: ['Honeydew can encourage sooty mould and attract other insects.'] },
            { title: 'Spread to nearby plants', body: ['Newly purchased or moved plants can introduce insects to other pots and garden areas.'] }
          ],
          columns: 3
        },
        { type: 'actions', links: [{ label: 'Get a Free Quote', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }] }
      ]
    },
    {
      id: 'methods', title: 'Mealybug Assessment and Management Options',
      blocks: [
        {
          type: 'cards',
          cards: [
            {
              title: 'Plant and pest identification',
              body: ['Establish the affected plant type and whether mealybugs or another sap-feeding pest is present.']
            },
            {
              title: 'Inspection of nearby plants',
              body: ['Look for signs on neighbouring plants and new growth to understand the extent of the issue.']
            },
            {
              title: 'Horticultural control options',
              body: ['A suitable horticultural specialist can assess physical or registered treatment options for the plant and location.']
            },
            {
              title: 'Ongoing plant checks',
              body: ['Monitor new growth and affected areas after management. Direct treatment availability and authorisations must be confirmed.']
            }
          ]
        }
      ]
    },
    {
      id: 'process', title: 'Mealybug Management – What Happens Next',
      blocks: [
        { type: 'text', text: 'This page is informational; horticultural treatment and service availability need separate confirmation.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'Identify the plant and insect',
              body: ['Photographs of leaves, stems and insects can help determine whether the pest is mealybug or another scale-like insect.'],
              more: { label: 'What this involves', text: ['Different plant species tolerate different cleaning and horticultural products.'] }
            },
            {
              title: 'Inspect nearby plants', body: ['Check newly purchased and neighbouring pot plants for early activity.'],
              more: { label: 'What this involves', text: ['Moving affected plants around a property can spread insects.'] }
            },
            {
              title: 'Consider appropriate plant-care measures',
              body: ['Isolation, careful manual removal, pruning or labelled horticultural products may be options depending on the plant.'],
              more: {
                label: 'What this involves',
                text: ['Household detergents and unlabelled insecticides may damage leaves, especially sensitive ornamentals.']
              }
            },
            {
              title: 'Monitor new growth and repeat activity',
              body: ['Eggs or hidden insects can remain in leaf joints, so a single removal pass may not be enough.'],
              more: {
                label: 'What this involves',
                text: ['For a larger collection or nursery, discuss the problem with a qualified horticultural professional.']
              }
            }
          ],
          numbered: true
        }
      ]
    },
    {
      id: 'pricing', title: 'Mealybug Management Pricing Melbourne',
      blocks: [
        {
          type: 'panel', title: 'Personalised service quote',
          body: [
            'Tell us which plants are affected and where the white cottony patches appear. We can discuss an appropriate assessment or specialist referral.',
            ['Plant type and number affected', 'Indoor or outdoor location', 'Extent of the infestation', 'Specialist availability'],
            'Pricing depends on the affected plants, extent of activity and availability of horticultural specialist support.',
            '**What will the quote include?** We explain the proposed work, total amount payable, whether GST applies and any preparation requirements.',
            '**What about follow-up?** Any recommended follow-up and its cost will be explained in your proposed quote.',
            '**Specialist requirements** Horticultural treatment or referral availability must be confirmed before booking.',
            '*A personalised quote is provided before booking. Specialist availability, authorisation where required, and final pricing are confirmed before booking.'
          ],
          actions: [{ label: 'Get a Free Quote', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }]
        }
      ]
    },
    {
      blocks: [
        {
          type: 'panel', tone: 'dark', title: 'Need help with mealybugs?',
          body: ['Discuss your property and request a personalised quote.'],
          actions: [{ label: 'Call 0406 161 308', href: 'tel:+61406161308' }, { label: 'Get a free quote', href: '#quote' }]
        }
      ]
    },
    {
      id: 'commercial', title: 'Mealybug management for Melbourne businesses',
      blocks: [
        { type: 'text', text: 'Plant pest enquiries for offices, retail premises and managed landscapes' },
        {
          type: 'text',
          text: 'Mealybugs can affect ornamental plants and spread between susceptible plants. Correct identification and plant-specific advice help avoid unsuitable treatments.'
        },
        {
          type: 'text',
          text: 'Tell us which plants are affected. We can discuss horticultural assessment or specialist referral, subject to confirmed availability.'
        },
        { type: 'actions', links: [{ label: 'Discuss your premises', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }] },
        {
          type: 'cards',
          cards: [
            { title: 'Offices and indoor plant displays', body: ['Identify affected plants and nearby displays that may need assessment.'] },
            { title: 'Retail and hospitality premises', body: ['Discuss activity on decorative plants in customer and staff areas.'] },
            {
              title: 'Managed properties and landscapes',
              body: ['Coordinate assessment with the property manager or landscape maintenance provider.']
            },
            { title: 'Ongoing plant monitoring', body: ['Discuss appropriate horticultural advice and specialist follow-up where available.'] },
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
      id: 'preparation', title: 'Prepare affected plants for assessment.',
      blocks: [
        { type: 'text', text: 'Note the affected plants and avoid moving potentially infested plants unnecessarily before receiving advice.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'Before the visit',
              body: [
                [
                  'Isolate affected potted plants where practical.',
                  'Identify the plant species and any recent chemical applications.',
                  'Photograph close-up infestations without moving pests between plants.',
                  'Do not apply strong household cleaning chemicals to foliage.'
                ]
              ]
            },
            {
              title: 'After the visit',
              body: [
                [
                  'Check new growth and hidden leaf joints regularly.',
                  'Follow any plant-specific product and sunlight precautions.',
                  'Keep infested cuttings contained during disposal.',
                  'Inspect neighbouring plants for early activity.'
                ]
              ]
            }
          ]
        },
        {
          type: 'panel', title: 'Monitor new growth and neighbouring plants.',
          body: [
            [
              '**Inspect newly acquired plants:** Quarantine and inspect new plants.',
              '**Separate affected plants where practical:** Avoid moving infested cuttings between gardens.',
              '**Monitor sheltered new growth:** Manage ants tending honeydew-producing insects.',
              '**Avoid moving affected material:** Maintain plant health and avoid unnecessary overfertilisation.'
            ]
          ]
        }
      ]
    },
    {
      id: 'species', title: 'Know the signs of mealybugs on plants',
      blocks: [
        { type: 'text', text: 'Check the underside of leaves and sheltered plant growth rather than room skirting boards.' },
        {
          type: 'cards',
          cards: [
            { title: 'White waxy clusters', body: ['Small oval insects or cottony deposits near leaf joints and stems.'] },
            { title: 'Sticky honeydew', body: ['Shiny residue on leaves or surfaces, sometimes followed by dark sooty mould.'] },
            { title: 'Ant attendance', body: ['Ant activity can occur around honeydew-producing colonies.'] },
            { title: 'Poor plant growth', body: ['Yellowing, distorted new growth or weakened plants may accompany heavy infestations.'] }
          ]
        }
      ]
    },
    {
      title: 'Check the plant, not the skirting board.',
      blocks: [
        { type: 'text', text: 'White cottony patches, sticky residue and associated ant activity can help identify the plant pest concern.' },
        {
          type: 'cards',
          cards: [
            { title: 'Cottony leaf joints', body: ['White waxy clusters often hide where leaves meet stems.'] },
            { title: 'Sticky leaves', body: ['Honeydew can encourage sooty mould on plant surfaces.'] },
            { title: 'Ants on stems', body: ['Ants may be attracted to honeydew-producing insects.'] },
            { title: 'Infested new plants', body: ['Nursery or second-hand plants can introduce mealybugs to a collection.'] }
          ]
        }
      ]
    },
    {
      title: 'Why DIY mealybug treatments may fail',
      blocks: [
        {
          type: 'text',
          text: 'Treating visible insects without inspecting nearby plants can leave concealed activity. Unsuitable products can damage plants. Seek plant-specific advice and confirm specialist availability.'
        },
        { type: 'subheading', text: 'Why a plant-specific answer matters.' },
        { type: 'text', text: 'Plant pest assessment and appropriate horticultural expertise help determine the right next step.' },
        { type: 'text', text: 'Contact us to discuss an appropriate plan and the proposed scope for your property.' },
        {
          type: 'cards',
          cards: [
            { title: 'Identify the host', body: ['Product tolerance and pruning decisions depend on the plant.'] },
            { title: 'Find hidden insects', body: ['Leaf joints and neighbouring pots can retain activity.'] },
            { title: 'Consider beneficial insects', body: ['Plant pest management may involve biological as well as physical methods.'] },
            { title: 'Confirm service scope', body: ['Horticultural pest work is not automatically part of general building pest control.'] }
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
          text: 'Reference: [official or specialist guidance](https://www.dpird.nsw.gov.au/agriculture/horticulture/pomes/pests-etc/mealybugs).'
        },
        {
          type: 'faqs',
          items: [
            {
              question: 'How much does mealybug management cost in Melbourne?',
              answer: ['A personalised quote is provided before booking. Specialist availability, authorisation where required, and final pricing are confirmed before booking. Pricing depends on the affected plants, extent of activity and availability of horticultural specialist support. We confirm the scope and price before booking.']
            },
            { question: 'Are mealybugs dangerous to people?', answer: ['They feed on plants rather than biting people.'] },
            {
              question: 'What are the white cottony patches on leaves?',
              answer: ['They may be mealybugs or another plant pest. Close inspection helps confirm.']
            },
            { question: 'Why are ants around the mealybugs?', answer: ['Ants may feed on honeydew produced by sap-feeding insects.'] },
            {
              question: 'Can I spray dishwashing liquid on my plant?',
              answer: ['Household mixtures can damage foliage. Use plant-safe advice and suitable labelled products.']
            },
            { question: 'Why do mealybugs return?', answer: ['They can hide in plant joints and on nearby plants; ongoing checks may be needed.'] },
            {
              question: 'Does A1 provide mealybug spraying?',
              answer: ['Direct horticultural treatment availability has not been confirmed. This page provides identification and referral guidance.']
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
      title: 'Professional mealybug management across Melbourne',
      blocks: [
        {
          type: 'text',
          text: 'We welcome residential and commercial mealybug management enquiries throughout metropolitan Melbourne. Specialist services and appointment availability are subject to confirmation. Choose your suburb to explore local pest control services.'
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
    title: 'Discuss Your Mealybug Management Enquiry',
    text: ['Send photos of the affected plant and insects if you can safely take them. We will discuss whether a suitable specialist service is available.'],
    small: ['Personalised quotes · Metropolitan Melbourne', 'Appointments and service scope subject to confirmation.'],
    asideTitle: 'Tell us about your pest problem.',
    aside: [
      'We will discuss your site, explain the next step and confirm the proposed quote before any work.',
      'Use the form on this page or call us directly.'
    ],
    formTitle: 'Request your pest control quote.', formText: 'Leave your details and we’ll contact you to discuss your enquiry.',
    formCall: 'Prefer to talk? [Call 0406 161 308](tel:+61406161308)',
    formPrivacy: 'We use your details to respond to your enquiry. Read our [privacy information](/content/privacy-policy).',
    service: 'Mealybug Management'
  },
  related: [{ label: 'Ant control', href: '/services/ant-control' }, { label: 'Contact', href: '/contact' }]
};
