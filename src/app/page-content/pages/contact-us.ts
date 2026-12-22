import { PageContent } from '../page-content.model';

export const page: PageContent = {
  pageNumber: 28, label: 'Contact Us', title: 'Contact Us',
  seoTitle: 'Contact A1 Termite & Pest Control Melbourne | A1 Termite & Pest Control',
  metaDescription: 'Contact A1 for pest control enquiries, personalised quotes and service availability across metropolitan Melbourne.',
  hero: {
    lead: 'Professional pest control for Melbourne homes and businesses. Speak with our team or request your free personalised quote.',
    text: 'Flexible appointments, clear service scope and tailored pest management solutions.'
  },
  sections: [
    {
      title: 'How can we help you?',
      blocks: [
        { type: 'text', text: 'Contact our Melbourne pest control team for a home treatment, business service or specialist pest concern.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'Speak with our team',
              body: ['Call to discuss pest activity, suitable appointment times and the next steps for your property.'],
              links: [{ label: 'Call 0406 161 308', href: 'tel:+61406161308' }]
            },
            {
              title: 'Request a written quote',
              body: ['Send your site details through the enquiry form. We will clarify the treatment scope, availability and price before booking.'],
              links: [{ label: 'Get a free quote', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }]
            },
            {
              title: 'Check your service area',
              body: ['We service metropolitan Melbourne, subject to appointment and specialist service availability.'],
              links: [{ label: 'Search your suburb', href: '#suburb-checker' }, { label: 'Explore all 32 suburb pages', href: '/content/service-areas' }]
            }
          ],
          columns: 3
        }
      ]
    },
    {
      title: 'Choose the right type of enquiry',
      blocks: [
        {
          type: 'text',
          text: 'Include the site address, pest activity and any access or preparation requirements so we can provide a useful response.'
        },
        {
          type: 'cards',
          cards: [
            {
              title: 'Residential pest control',
              body: ['Tell us about the affected areas, property size, pest activity and any children, pets or sensitive occupants.'],
              links: [{ label: 'Explore residential services', href: '/services/residential-pest-control' }]
            },
            {
              title: 'Commercial pest management',
              body: ['Include your business type, site address, operating hours, affected areas, service frequency and reporting requirements.'],
              links: [{ label: 'Explore commercial services', href: '/services/commercial-pest-control' }]
            },
            {
              title: 'Termites and specialist treatments',
              body: ['Describe the signs and affected areas. For suspected termite activity, avoid disturbing the area before assessment.'],
              links: [{ label: 'Explore specialist services', href: '/services' }]
            }
          ],
          columns: 3
        }
      ]
    },
    {
      title: 'What happens after you contact us?',
      blocks: [
        { type: 'text', text: 'A straightforward process from your initial enquiry to an agreed service.' },
        {
          type: 'cards',
          cards: [
            { title: 'We review your enquiry', body: ['We clarify the pest concern, property details and any access or scheduling needs.'] },
            {
              title: 'We confirm the proposed scope',
              body: ['We explain the suitable assessment or treatment, preparation requirements and quotation.']
            },
            {
              title: 'We arrange your appointment',
              body: ['Once the scope and quote are accepted, we coordinate a suitable service time and next steps.']
            }
          ],
          columns: 3, numbered: true
        }
      ]
    },
    { blocks: [{ type: 'suburb-checker' }] }
  ],
  quote: {
    title: 'Request your personalised pest control quote',
    text: ['Tell us about the pest, property and suburb. We confirm the treatment scope, availability and price before booking.'],
    formTitle: 'Request a free quote', formText: 'Tell us about your property and pest concerns.',
    formPrivacy: 'Read our [privacy information](/content/privacy-policy).'
  }
};
