import { PageContent } from '../page-content.model';

export const page: PageContent = {
  pageNumber: 23, label: 'Termite Management Systems', title: 'Termite Management Systems for Melbourne Properties',
  seoTitle: 'Termite Management Systems Melbourne | Barriers & Monitoring',
  metaDescription: 'Discuss termite barriers, monitoring systems and protection options for Melbourne properties, including existing buildings and new construction.',
  hero: {},
  sections: [
    {
      blocks: [
        {
          type: 'notice', title: 'Publication check needed.',
          text: ['Verify training, product accreditation, applicable building requirements and documentation for each offered system.']
        },
        {
          type: 'text',
          text: 'A termite management system is not a one-size-fits-all product. The building design, foundation, access, site conditions and stage of construction influence which systems may be suitable. Our technicians can assess your requirements and discuss the available options.'
        }
      ]
    },
    {
      title: 'Protection for Existing Buildings',
      blocks: [
        {
          type: 'text',
          text: 'For existing properties, the approach may involve an appropriate chemical management system or monitoring and baiting arrangement, depending on the building and infestation status. We review accessible perimeter conditions and any existing system information before recommending work. Active termite activity may require separate treatment.'
        }
      ]
    },
    {
      title: 'New Homes, Extensions and Renovations',
      blocks: [
        {
          type: 'text',
          text: 'Termite management requirements for construction depend on the site, building design, applicable building rules and approved construction details. We discuss the project scope and coordinate with the relevant builder or building professional where required. Installation is subject to the system\'s specifications and installer requirements.'
        },
        { type: 'text', text: 'What Happens After Installation?' },
        {
          type: 'text',
          text: 'Different systems have different inspection, maintenance and renewal requirements. We explain the relevant documentation, recommended inspection schedule and conditions that can affect ongoing performance. Keep any installation notices and records with your property information, and seek advice before alterations or landscaping that may interfere with the system.'
        }
      ]
    },
    {
      title: 'Information we need for a system quotation',
      blocks: [
        {
          type: 'text',
          text: 'For an existing property, tell us the foundation type if known, any previous termite activity and whether a system is already installed. For new construction, send the relevant plans, construction stage and builder contact. The installation scope, system specifications and documentation must be agreed before work begins.'
        }
      ]
    },
    {
      title: 'Management System FAQs',
      blocks: [
        {
          type: 'faqs',
          items: [
            { question: 'Which barrier is best?', answer: ['There is no universal answer. We need to assess the construction, site and objectives.'] },
            {
              question: 'How long does a barrier last?',
              answer: ['It depends on the product, installation conditions and maintenance requirements. We do not quote a universal lifespan.']
            },
            {
              question: 'Can you work with my builder?',
              answer: ['Tell us about the project and construction stage. We will confirm whether the requested installation is within our scope and authorisations.']
            }
          ]
        },
        { type: 'actions', links: [{ label: 'Request a Termite Management System Quote', href: '#quote' }] }
      ]
    }
  ],
  quote: {
    title: 'Tell us what you have noticed.',
    text: ['Share the property suburb and a brief description of the pest activity. We can discuss the service and appointment options.'],
    formTitle: 'Tell us what’s happening.',
    formPrivacy: 'Your details will be used to respond to your enquiry. See our [Privacy Policy](/privacy).',
    service: 'Termite Management Systems'
  },
  related: [{ label: 'Termite inspections', href: '/services/termite-inspections' }, { label: 'Termite prevention', href: '/services/termite-prevention' }]
};
