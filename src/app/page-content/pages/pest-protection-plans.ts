import { PageContent } from '../page-content.model';

export const page: PageContent = {
  label: 'Pest protection plans', parent: { label: 'Pest control guides', href: '/content/pest-control-guides' },
  title: 'Pest Protection Plans Melbourne', seoTitle: 'Pest Protection Plans Melbourne | A1 Termite & Pest Control',
  metaDescription: 'Explore one-off, annual, regular and commercial pest protection options in Melbourne, including proposed service inclusions, frequency and follow-up terms.',
  hero: {
    lead: 'Choose one-off treatment or a preventative pest management plan tailored to your Melbourne home or business.',
    text: 'Compare service options and discuss the right level of ongoing protection for your property.',
    action: { label: 'Discuss a protection plan', href: '#quote' }
  },
  sections: [
    {
      title: 'Pest protection options for Melbourne properties',
      blocks: [
        { type: 'text', text: 'Choose a level of service based on your property, pest history and ongoing needs.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'One-off pest control',
              body: [
                'For an isolated pest problem. An inspection and targeted general treatment of agreed pests and accessible areas, with practical prevention advice.',
                '**Selected services from $180**'
              ],
              links: [{ label: 'Explore general pest control', href: '/services/general-pest-control' }]
            },
            {
              title: 'Annual home protection',
              body: [
                'A scheduled annual general pest service, a reminder for your next review and guidance on keeping common pests under control.',
                { draft: 'Proposed $249/year — draft' },
                'Draft inclusion: one scheduled visit and an activity review.'
              ]
            },
            {
              title: 'Regular preventative protection',
              body: [
                'For recurring activity or properties with elevated pest pressure. Scheduled inspections, targeted treatments when appropriate, and a review of property conditions.',
                { draft: 'Proposed $420/year — draft' },
                'Draft inclusion: two scheduled visits, approximately six months apart.'
              ]
            },
            {
              title: 'Commercial pest protection',
              body: [
                'Site-specific planned monitoring, agreed treatment, service records and prevention recommendations around your trading hours.',
                { draft: 'Proposed from $110/visit — draft' }
              ],
              links: [{ label: 'Explore commercial pest management', href: '/services/commercial-pest-control' }]
            }
          ]
        },
        {
          type: 'notice', title: 'Draft — confirm before launch',
          text: [
            'Owner to approve annual and regular plan prices, GST-inclusive consumer pricing, eligible property sizes, number of visits, commercial minimum charge, extra visits, payment arrangements and cancellation terms. The $180 general-treatment starting price is already advertised elsewhere on the site; its inclusions and GST status must still be verified.',
            'Illustrative planning details only; not an advertised offer, guarantee or binding service term. Final written quotes and service terms will apply.'
          ]
        }
      ]
    },
    {
      title: 'What regular pest protection can include',
      blocks: [
        {
          type: 'text',
          text: 'We tailor inspections, monitoring and targeted treatments to the risk at your property, rather than automatically applying pesticides at every visit.'
        },
        {
          type: 'cards',
          cards: [
            {
              title: 'Earlier detection',
              body: ['Identify recurring pest activity, access points and conducive conditions before a problem escalates.']
            },
            {
              title: 'Planned servicing',
              body: ['Agree on service dates and inspection frequency, with recommendations adjusted when conditions change.']
            },
            {
              title: 'Covered pests',
              body: ['General plans may cover agreed common ants, spiders, silverfish and other listed general pests. Confirm species, accessible areas and exclusions.'],
              links: [{ label: 'General service scope', href: '/services/general-pest-control' }]
            },
            {
              title: 'Specialist exclusions',
              body: ['Termites, bed bugs, German cockroaches, rodents, wildlife, severe infestations and treatments beyond the written scope may require separate assessment and quotation.'],
              links: [{ label: 'Specialist services', href: '/services' }]
            },
            {
              title: 'Follow-up support',
              body: ['We review continuing reported activity against the agreed service, product directions and any written follow-up terms.']
            },
            {
              title: 'Practical prevention',
              body: ['Receive recommendations about food, waste, moisture, access gaps and property maintenance to reduce recurrence.']
            }
          ]
        }
      ]
    },
    {
      title: 'How ongoing pest protection works',
      blocks: [
        { type: 'text', text: 'Four simple stages from enquiry to review.' },
        {
          type: 'cards',
          cards: [
            { title: 'Initial assessment', body: ['Discuss pest concerns, property layout, sensitive occupants and access.'] },
            { title: 'Agree your plan', body: ['Confirm price, covered pests, visits, exclusions and follow-up arrangements in writing.'] },
            { title: 'Scheduled visits', body: ['Carry out the agreed inspection, monitoring and suitable targeted treatment.'] },
            { title: 'Review and adjust', body: ['Use observations and customer feedback to recommend adjustments to the next visit.'] }
          ],
          numbered: true
        }
      ]
    },
    {
      title: 'Frequently asked questions',
      blocks: [
        { type: 'text', text: 'Answers to common questions about ongoing pest protection, service schedules and follow-up.' },
        {
          type: 'faqs',
          items: [
            {
              question: 'Does an annual plan include unlimited call-outs?',
              answer: ['No unlimited call-outs are included by default. Any proposed additional visit, included review or re-treatment is subject to the agreed written plan. Included follow-up terms to be confirmed — draft']
            },
            {
              question: 'Are termites included in a general pest protection plan?',
              answer: ['No. Termite inspections, active termite treatments and prevention systems are separate services, with their own inspection and maintenance recommendations.']
            },
            {
              question: 'Can I choose six-monthly or quarterly servicing?',
              answer: ['Yes, these are options to discuss based on the pest, property and findings. A proposed quarterly schedule is not a blanket requirement to apply pesticides every three months.']
            },
            {
              question: 'Can a business arrange after-hours servicing?',
              answer: ['Discuss operating hours, permitted access, staff and food safety requirements when requesting a commercial proposal. Availability will be confirmed before booking.']
            }
          ]
        },
        {
          type: 'panel', title: 'Have a question?', body: ['Speak with our team or request your personalised pest protection quote.'],
          actions: [{ label: 'Get a free quote', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }]
        }
      ]
    },
    {
      title: 'Related guides and services',
      blocks: [
        { type: 'text', text: 'Find practical guidance and explore services that complement your pest protection plan.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'Planning your pest control',
              body: ['Understand when to schedule a service and what influences the price of your treatment.'],
              links: [
                { label: 'How often should you get pest control?', href: '/content/how-often-pest-control' },
                { label: 'Pest control cost guide', href: '/content/pest-control-cost-guide' }
              ]
            },
            {
              title: 'Before and after your service', body: ['Know how to prepare and what you can expect from our team.'],
              links: [
                { label: 'Preparing for pest control', href: '/content/prepare-for-pest-control' },
                { label: 'Our service commitment', href: '/content/service-commitment' }
              ]
            },
            {
              title: 'Specialist and business services',
              body: ['Explore separate management programmes for commercial premises and termite concerns.'],
              links: [
                { label: 'Commercial pest control', href: '/services/commercial-pest-control' },
                { label: 'Termite inspections', href: '/services/termite-inspections' }
              ]
            }
          ],
          columns: 3
        }
      ]
    },
    { blocks: [{ type: 'suburb-checker' }] }
  ],
  quote: {
    title: 'Ready to protect your property?',
    text: ['Whether you need a one-off treatment, annual protection or regular pest management, speak with us about your property and receive an appropriate, personalised quote.'],
    formTitle: 'Request a free quote', formText: 'Tell us about your property and pest concerns.',
    formPrivacy: 'Read our [privacy information](/content/privacy-policy).'
  }
};
