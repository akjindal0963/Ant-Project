import { PageContent } from '../page-content.model';

export const page: PageContent = {
  label: 'How often to arrange pest control', parent: { label: 'Pest control guides', href: '/content/pest-control-guides' },
  title: 'How Often Should You Get Pest Control?', seoTitle: 'How Often Should You Get Pest Control? | A1 Termite & Pest Control',
  metaDescription: 'Compare practical pest control review intervals for Melbourne homes, higher-risk properties, commercial sites and termite inspections, with seasonal advice.',
  hero: {
    lead: 'Understand when a one-off service, a regular inspection or an ongoing pest management plan may be appropriate.',
    text: 'There is no universal treatment frequency; use these indicative schedules as a starting point for a property-specific assessment.',
    action: { label: 'Discuss a service schedule', href: '#quote' }
  },
  sections: [
    {
      title: 'How often should different properties be reviewed?',
      blocks: [
        { type: 'text', text: 'These intervals are examples for discussion, not a requirement to apply pesticides on a fixed calendar.' },
        {
          type: 'table', columns: ['Property or concern', 'Indicative review schedule'],
          rows: [
            { label: 'Low-risk residential property', value: 'Annual review (around 12 months)' },
            { label: 'Recurring household pest activity', value: 'Review every 3–6 months if appropriate' },
            { label: 'An active or specialist infestation', value: 'Pest- and treatment-specific follow-up' },
            { label: 'Offices, warehouses and other commercial sites', value: 'Risk-based monitoring; monthly or quarterly review may be discussed' },
            {
              label: 'Restaurants and food businesses',
              value: 'Regular monitoring determined by food safety risk, pest activity and site requirements'
            },
            { label: 'Termite inspections', value: 'Professional inspection every 12 months, or sooner when recommended' }
          ]
        },
        {
          type: 'text',
          text: 'Termite inspection guidance: [Victorian building authority\'s termite guide](https://www.vba.vic.gov.au/consumers/guides/termites). Food businesses: [Food Standards Australia New Zealand — controlling pests](https://www.foodstandards.gov.au/business/food-safety/pests). General pest review examples are indicative recommendations, not regulatory intervals.'
        }
      ]
    },
    {
      title: 'Seasonal pest considerations in Melbourne',
      blocks: [
        { type: 'text', text: 'Pest pressure varies according to weather, property conditions and species. Activity may occur at any time of year.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'Spring',
              body: ['Rising temperatures can increase visible ant, insect and other pest activity. Check access points and monitor recurring sightings.']
            },
            {
              title: 'Summer',
              body: ['Warm conditions often encourage activity around food, moisture and outdoor areas. Watch for ants, flies, wasps and potential termite evidence.']
            },
            { title: 'Autumn', body: ['As conditions cool, monitor for rodents seeking food or shelter, and check suitable gaps and stored items.'] },
            {
              title: 'Winter',
              body: ['Indoor shelter, warmth and moisture may still support pests. Inspect accessible areas and address leaks, waste and food storage.']
            }
          ]
        }
      ]
    },
    {
      title: 'When to arrange a review sooner',
      blocks: [
        { type: 'text', text: 'Do not wait until the next scheduled service if there are new signs of a problem.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'Recurring insects indoors',
              body: ['Repeated cockroach sightings, recurring trails or suspected bed bugs may need specialist assessment.'],
              links: [{ label: 'Pest services', href: '/services' }]
            },
            {
              title: 'Rodent evidence',
              body: ['New droppings, gnaw marks, unusual noises or food contamination warrant prompt assessment.'],
              links: [{ label: 'Rodent control', href: '/services/rodent-control' }]
            },
            {
              title: 'Suspected termites',
              body: ['Mud shelter tubes, damaged timber or winged insects indoors warrant timely professional advice. Avoid disturbing evidence.'],
              links: [{ label: 'Termite warning signs', href: '/content/early-signs-termites' }]
            },
            {
              title: 'Pests in food or sensitive areas',
              body: ['Act promptly and review your site controls, monitoring and relevant food safety procedures.'],
              links: [{ label: 'Restaurant pest management', href: '/services/commercial-restaurant-pest-control' }]
            }
          ]
        }
      ]
    },
    {
      title: 'Frequently asked questions',
      blocks: [
        { type: 'text', text: 'Answers to common questions about residential, commercial and termite review schedules.' },
        {
          type: 'faqs',
          items: [
            {
              question: 'Should I get general pest control every six months?',
              answer: ['Six-monthly reviews can suit some higher-risk properties, but low-risk homes may only need annual assessment or a one-off response. The treatment selected depends on actual findings and appropriate product directions.']
            },
            {
              question: 'Do termites need spraying every year?',
              answer: ['An annual professional termite inspection is recommended, especially in higher-risk areas. Inspection is not the same as treatment. Management systems and treatments have building-specific inspection and maintenance requirements.']
            },
            {
              question: 'Is pest control necessary during winter?',
              answer: ['It depends on the pest and property. Some pests continue indoors, and rodent activity can change as the seasons cool. Review observed activity rather than assuming the season alone determines treatment.']
            },
            {
              question: 'Can I arrange ongoing commercial monitoring?',
              answer: ['Yes. Frequency, inspection areas, records and action thresholds are agreed around site risk, operational requirements and findings.']
            }
          ]
        },
        {
          type: 'panel', title: 'Have a question?',
          body: ['Speak with us about the pest activity and review schedule for your property.'],
          actions: [{ label: 'Get a free quote', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }]
        }
      ]
    },
    {
      title: 'Related guides and services',
      blocks: [
        { type: 'text', text: 'Explore protection plans, termite services and pest management for businesses.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'Preventative pest protection', body: ['Compare plans, service frequency and factors that affect your quote.'],
              links: [
                { label: 'Compare protection plans', href: '/content/pest-protection-plans' },
                { label: 'Pest control cost guide', href: '/content/pest-control-cost-guide' }
              ]
            },
            {
              title: 'Termite inspections', body: ['Learn the warning signs and when professional inspection is recommended.'],
              links: [
                { label: 'Early signs of termites', href: '/content/early-signs-termites' },
                { label: 'Termite inspections', href: '/services/termite-inspections' }
              ]
            },
            {
              title: 'Commercial pest management', body: ['Discuss site-specific schedules, monitoring and service commitments.'],
              links: [
                { label: 'Commercial pest management', href: '/services/commercial-pest-control' },
                { label: 'Our service commitment', href: '/content/service-commitment' }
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
    title: 'Choose a pest management schedule that suits your property',
    text: ['Let us know what pests you are experiencing, your property\'s history and its use. We can discuss inspection, targeted treatment and review options.'],
    formTitle: 'Request a free quote', formText: 'Tell us about your property and pest concerns.',
    formPrivacy: 'Read our [privacy information](/content/privacy-policy).'
  }
};
