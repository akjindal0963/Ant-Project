import { PageContent } from '../page-content.model';

export const page: PageContent = {
  label: 'Our service commitment', parent: { label: 'Pest control guides', href: '/content/pest-control-guides' },
  title: 'Our Pest Control Service Commitment', seoTitle: 'Pest Control Service Commitment | A1',
  metaDescription: 'Discover A1\'s pest control service commitment: clear quotes, communication, targeted treatments, aftercare and how we assess continuing pest activity.',
  hero: {
    lead: 'Know what to expect before, during and after your pest control appointment.',
    text: 'Clear scope, sensible treatment methods, practical advice and a straightforward way to raise a concern.',
    action: { label: 'Request a service quote', href: '#quote' }
  },
  sections: [
    {
      title: 'Our service commitments',
      blocks: [
        { type: 'text', text: 'Our aim is to make the entire process clear, practical and professional.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'Transparent pricing',
              body: ['We explain covered pests, treatment areas, pricing and applicable follow-up terms before proceeding. Changes outside the agreed scope are discussed first.']
            },
            {
              title: 'Professional credentials',
              body: [
                'We confirm the licence authorisation needed for regulated work and provide relevant credentials for customers and commercial onboarding.',
                { draft: 'Licence number to be added — draft' },
                { draft: 'ABN to be added — draft' },
                { draft: 'Insurance details to be added — draft' }
              ]
            },
            {
              title: 'Responsible treatment',
              body: ['We assess the pest and site, select suitable methods and follow applicable product directions and precautions. We do not claim pesticides are completely risk-free.']
            },
            {
              title: 'Clear communication',
              body: ['We confirm appointment arrangements, access requirements and relevant preparation. If circumstances change, we communicate with the authorised contact.']
            },
            {
              title: 'Practical prevention and aftercare',
              body: ['We explain relevant post-treatment precautions, expected outcomes and practical measures for reducing recurring pest activity.']
            },
            {
              title: 'Responsive follow-up',
              body: ['If activity continues, contact us with details and we will review the agreed treatment and appropriate next steps.']
            }
          ]
        }
      ]
    },
    {
      title: 'Proposed service targets and follow-up policy',
      blocks: [
        {
          type: 'notice', title: 'Draft — confirm before launch',
          text: [
            'The targets below are suggestions for the owner to approve prior to launch; they are not customer commitments yet.',
            'Illustrative planning details only; not an advertised offer, guarantee or binding service term. Final written quotes and service terms will apply.'
          ]
        },
        {
          type: 'cards',
          cards: [
            {
              title: 'Booking and arrival',
              body: [
                'Proposed: acknowledge enquiries within one business day; agree a two-hour arrival window where practical and advise customers of material delays.',
                { draft: 'Response target and arrival window — draft' }
              ]
            },
            {
              title: 'General pest follow-up',
              body: [
                'Proposed: a 90-day eligible-pest follow-up assessment period for selected general treatments; an additional treatment only where justified and included in the written terms.',
                { draft: '90-day proposed period — draft' }
              ]
            },
            {
              title: 'Specialist treatment follow-up',
              body: [
                'Proposed: a 30-day activity review for selected specialist programmes, with any scheduled visits, charges and exclusions specifically set out in the quote. Termite warranties depend on the system, inspection and written contract.',
                { draft: '30-day proposed review — draft' }
              ]
            }
          ]
        }
      ]
    },
    {
      title: 'What happens if pest activity continues?',
      blocks: [
        {
          type: 'text',
          text: 'Effective management may require monitoring, more than one visit or corrective property measures. We do not promise an immediate or permanently pest-free result.'
        },
        {
          type: 'cards',
          cards: [
            {
              title: '1. Contact us',
              body: ['Explain the pest, location, date of treatment, timing and current signs. Photographs can help if safe to obtain.'],
              links: [{ label: 'Contact A1', href: '/content/contact-us' }]
            },
            {
              title: '2. Review the scope',
              body: ['We consider identification, treatment method, expected activity, aftercare, the property conditions and any applicable written service terms.']
            },
            {
              title: '3. Agree next steps',
              body: ['We explain whether monitoring, a further assessment, remedial work or additional treatment is recommended. Any extra charge or excluded work is discussed before proceeding.']
            }
          ]
        },
        {
          type: 'text',
          text: 'Nothing in these service commitments excludes or restricts rights or remedies that cannot be excluded under Australian Consumer Law. A voluntary follow-up policy is additional to statutory consumer guarantees.'
        }
      ]
    },
    {
      title: 'Before, during and after your appointment',
      blocks: [
        {
          type: 'cards',
          cards: [
            {
              title: 'Before your service',
              body: ['Confirm the quotation, pests covered, access, preparation, sensitive occupants and terms.'],
              links: [{ label: 'Preparation guide', href: '/content/prepare-for-pest-control' }]
            },
            { title: 'During your service', body: ['Carry out the agreed scope and explain material findings or variations.'] },
            {
              title: 'After your service',
              body: [
                'Explain re-entry instructions, cleaning, monitoring and what to do if concerns continue. Proposed written service summary:',
                { draft: 'format to confirm — draft' }
              ]
            },
            {
              title: 'Commercial documentation',
              body: ['Agree monitoring records, treatment reporting, access and authorisation arrangements before service.'],
              links: [{ label: 'Commercial services', href: '/services/commercial-pest-control' }]
            }
          ]
        }
      ]
    },
    {
      title: 'Frequently asked questions',
      blocks: [
        { type: 'text', text: 'Answers to common questions about service standards, pricing, follow-ups and what you can expect from A1.' },
        {
          type: 'faqs',
          items: [
            {
              question: 'Can you guarantee I will never see another pest?',
              answer: ['No. Future pest activity depends on site conditions, weather, entry points, neighbouring properties and other factors. Any specific follow-up warranty must be written and agreed before service.']
            },
            {
              question: 'What if the pest returns?',
              answer: ['Contact us so we can review the pest, treatment, timing and agreed terms. Re-infestation, specialist pests, structural repairs or new activity may require a separate scope. Statutory consumer rights continue to apply.']
            },
            {
              question: 'Will I know the price before work begins?',
              answer: ['Yes. The agreed quote should identify the service, scope, total payable amount and any additional work requiring your approval.']
            },
            {
              question: 'Can I request proof of licensing or insurance?',
              answer: ['Ask us for the relevant credentials, particularly before regulated work or commercial onboarding. The licence, ABN and insurance details will be completed on the website before launch.']
            }
          ]
        },
        {
          type: 'panel', title: 'Have a question?', body: ['Speak with our team about the agreed service scope or any concerns.'],
          actions: [{ label: 'Get a free quote', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }]
        }
      ]
    },
    {
      title: 'Related guides and services',
      blocks: [
        { type: 'text', text: 'Understand our approach, prepare for your visit and explore ongoing protection.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'Plan your pest control', body: ['Compare the appropriate service scope, pricing and protection options.'],
              links: [
                { label: 'Pest control cost guide', href: '/content/pest-control-cost-guide' },
                { label: 'Pest protection plans', href: '/content/pest-protection-plans' }
              ]
            },
            {
              title: 'Before and after your service', body: ['Learn how to prepare and arrange reviews for recurring activity.'],
              links: [
                { label: 'Preparing for pest control', href: '/content/prepare-for-pest-control' },
                { label: 'How often to arrange pest control', href: '/content/how-often-pest-control' }
              ]
            },
            {
              title: 'About A1 and support', body: ['Learn more about the business or speak with our team.'],
              links: [{ label: 'About A1', href: '/content/about-us' }, { label: 'Contact us', href: '/content/contact-us' }]
            }
          ],
          columns: 3
        }
      ]
    },
    { blocks: [{ type: 'suburb-checker' }] }
  ],
  quote: {
    title: 'Speak with us about your pest concerns',
    text: ['Tell us what you are seeing and where. We will discuss the appropriate scope, price and service arrangements before you book.'],
    formTitle: 'Request a free quote', formText: 'Tell us about your property and pest concerns.',
    formPrivacy: 'Read our [privacy information](/content/privacy-policy).'
  }
};
