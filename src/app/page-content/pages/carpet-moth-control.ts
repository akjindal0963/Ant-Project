import { PageContent } from '../page-content.model';

export const page: PageContent = {
  pageNumber: 16, label: 'Carpet Moth Control', title: 'Carpet and Clothes Moth Treatment in Melbourne',
  seoTitle: 'Carpet & Clothes Moth Control Melbourne | A1 Pest Control',
  metaDescription: 'Professional assessment and treatment of carpet and clothes moth activity, including wool carpets, rugs and stored clothing.',
  hero: {},
  sections: [
    {
      blocks: [
        {
          type: 'text',
          text: 'Carpet and clothes moths can develop in places that receive little disturbance, including beneath furniture, around rug edges and inside wardrobes. The damage may not be noticed until furniture is moved or clothing is taken out of storage.'
        },
        { type: 'text', text: 'Is It a Textile Moth?' },
        {
          type: 'text',
          text: 'Unlike pantry moths, textile moth larvae can feed on suitable animal-derived fibres such as wool, hair and feathers. Signs may include small moths, larval cases, webbing or irregular damage to susceptible materials. Our technicians assess the evidence before selecting a treatment.'
        }
      ]
    },
    {
      title: 'Dealing With the Infestation',
      blocks: [
        {
          type: 'text',
          text: 'We focus on accessible affected areas and potential sources. Depending on the findings, treatment may involve suitable professional products, cleaning recommendations and monitoring. Infested items may need separate laundering, professional cleaning or other appropriate handling. We explain how to avoid spreading activity to unaffected storage areas.'
        },
        {
          type: 'text',
          text: 'Inspect stored woollens and rugs regularly. Vacuum beneath furniture and around carpet edges, and store clean textiles in suitable containers.'
        }
      ]
    },
    {
      title: 'Keep affected textiles separate',
      blocks: [
        {
          type: 'text',
          text: 'If you notice damage in a wardrobe or along the edges of a wool rug, avoid transferring suspect items into unaffected cupboards. Note which materials are damaged and whether they were stored for long periods. We can discuss suitable cleaning and treatment options, taking care to distinguish pest damage from ordinary fabric wear.'
        }
      ]
    },
    {
      title: 'FAQs',
      blocks: [
        {
          type: 'faqs',
          items: [
            {
              question: 'Can moths damage synthetic carpet?',
              answer: ['Natural fibres are generally more susceptible, but blends or accumulated organic material may also support activity. Identification is needed.']
            },
            {
              question: 'Will treatment repair damaged fabric?',
              answer: ['No. It addresses the pest; existing damage requires separate repair or replacement.']
            },
            {
              question: 'Do you treat pantry moths too?',
              answer: ['Discuss the insect with us first, because stored-food pests need a different approach.']
            }
          ]
        },
        { type: 'actions', links: [{ label: 'Book a Carpet or Clothes Moth Inspection', href: '#quote' }] }
      ]
    }
  ],
  quote: {
    title: 'Tell us what you have noticed.',
    text: ['Share the property suburb and a brief description of the pest activity. We can discuss the service and appointment options.'],
    formTitle: 'Tell us what’s happening.',
    formPrivacy: 'Your details will be used to respond to your enquiry. See our [privacy policy](/privacy-policy).',
    service: 'Carpet Moth Control'
  },
  related: [
    { label: 'Carpet beetles', href: '/services/carpet-beetle-control' },
    { label: 'Residential pest control', href: '/services/residential-pest-control' }
  ]
};
