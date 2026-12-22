import { PageContent } from '../page-content.model';

export const page: PageContent = {
  pageNumber: 30, label: 'Terms and Conditions — draft for business/legal review', title: 'Service Terms and Conditions',
  seoTitle: 'Service Terms & Conditions | A1 Termite & Pest Control',
  metaDescription: 'Draft general service terms covering quotations, access, treatment preparation, follow-up and consumer rights for A1 pest control services.',
  hero: {},
  sections: [
    {
      blocks: [
        {
          type: 'notice', title: 'Draft for business and legal review.',
          text: ['Please confirm the business details, data practices and service terms before publishing this page.']
        },
        {
          type: 'text',
          text: 'These general terms describe how A1 Termite & Pest Control arranges and delivers pest control services. The agreed quotation, inspection agreement or service-specific conditions provide the details of the work to be undertaken.'
        }
      ]
    },
    {
      title: 'Quotations and Scope',
      blocks: [
        {
          type: 'text',
          text: 'A quotation is based on the information available at the time and the agreed service scope. If site conditions, accessibility or pest activity differ materially from the information supplied, we will explain any proposed variation and obtain agreement before carrying out additional chargeable work. Applicable fees and the total price will be communicated before the relevant service is accepted.'
        }
      ]
    },
    {
      title: 'Appointments and Access',
      blocks: [
        {
          type: 'text',
          text: 'Customers should arrange suitable access and provide relevant information about occupants, pets, sensitive areas and site restrictions. If an appointment cannot proceed safely or as agreed, we will discuss suitable alternatives. Any cancellation, rescheduling or failed-access fees must be disclosed and agreed in advance.'
        }
      ]
    },
    {
      title: 'Treatment Preparation and Results',
      blocks: [
        {
          type: 'text',
          text: 'Customers should follow the preparation and aftercare instructions provided for their service. Outcomes may be influenced by pest species, infestation extent, building conditions, access, neighbouring activity and other factors. Some infestations require repeat visits. We explain the agreed work and expected follow-up arrangements.'
        }
      ]
    },
    {
      title: 'Inspection Limitations and Follow-up',
      blocks: [
        {
          type: 'text',
          text: 'Inspection services are limited to the agreed scope and relevant accessible areas. Concealed or inaccessible activity may not be identified. Any warranty, monitoring schedule, follow-up conditions and exclusions specific to a service will be set out in the applicable written quotation or agreement. These arrangements do not remove or limit rights that cannot lawfully be excluded.'
        }
      ]
    },
    {
      title: 'Payments and Concerns',
      blocks: [
        {
          type: 'text',
          text: 'Payment arrangements are set out in the agreed quotation or invoice. If you have a concern about work carried out, please contact us so that we can assess the issue and discuss the appropriate response.'
        }
      ]
    },
    {
      title: 'Australian Consumer Law',
      blocks: [
        {
          type: 'text',
          text: 'Nothing in these terms excludes, restricts or modifies consumer guarantees or remedies that cannot lawfully be excluded under Australian Consumer Law.'
        }
      ]
    }
  ]
};
