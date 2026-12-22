import { PageContent } from '../page-content.model';

export const page: PageContent = {
  pageNumber: 26, label: 'Service Areas', title: 'Pest control locations across Melbourne',
  seoTitle: 'Pest control locations across Melbourne | A1 Termite & Pest Control',
  metaDescription: 'Explore A1 pest control service areas across metropolitan Melbourne.',
  hero: {
    lead: 'Choose your suburb to find local pest control information.',
    text: 'Selected general pest treatments start from $180. Final pricing depends on the pest, property and required work.',
    action: { label: 'Explore services', href: '#local-services' }
  },
  sections: [
    {
      id: 'local-services', title: 'Choose your suburb',
      blocks: [
        { type: 'suburb-checker' },
        { type: 'areas' },
        { type: 'text', text: 'Can’t find your suburb? [Ask us about service availability.](#quote) [Call 0406 161 308](tel:+61406161308)' }
      ]
    }
  ],
  quote: {
    title: 'Tell us what you have noticed.',
    text: ['Share the property suburb and a brief description of the pest activity. We can discuss the service and appointment options.'],
    formTitle: 'Not sure what pest it is?', formText: 'Tell us what you have seen and we will discuss the next step.',
    formPrivacy: 'Read our [privacy information](/content/privacy-policy).'
  },
  related: [
    { label: 'Melton', href: '/service-areas/melton' },
    { label: 'Caroline Springs', href: '/service-areas/caroline-springs' },
    { label: 'Tarneit', href: '/service-areas/tarneit' },
    { label: 'Truganina', href: '/service-areas/truganina' },
    { label: 'Werribee', href: '/service-areas/werribee' }
  ]
};
