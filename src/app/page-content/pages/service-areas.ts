import { PageContent } from '../page-content.model';

export const page: PageContent = {
  label: 'Service areas', parent: null, title: 'Pest control locations across Melbourne',
  seoTitle: 'Pest control locations across Melbourne | A1 Termite & Pest Control',
  metaDescription: 'Explore A1 pest control service areas across metropolitan Melbourne.',
  // This page opens with the suburb search in place of the usual introduction.
  hero: {},
  sections: [
    {
      id: 'local-services', title: 'Suburbs by region',
      blocks: [
        { type: 'areas' },
        { type: 'text', text: 'Services start from $180, except termite and commercial work, which are by free quote. Note: Final prices will depend on the type of treatment, level of infestation, and size of the property. Not sure about your address? [Ask us about service availability](#quote) or call [0406 161 308](tel:+61406161308).' }
      ]
    }
  ],
  quote: {
    title: 'Tell us what you have noticed',
    text: ['Share the property suburb and a brief description of the pest activity. We can discuss the service and appointment options.'],
    formTitle: 'Not sure what pest it is?', formText: 'Tell us what you have seen and we will discuss the next step.',
    formPrivacy: 'Read our [privacy policy](/privacy-policy).'
  },
  related: [
    { label: 'Melton', href: '/service-areas/melton' },
    { label: 'Caroline Springs', href: '/service-areas/caroline-springs' },
    { label: 'Tarneit', href: '/service-areas/tarneit' },
    { label: 'Truganina', href: '/service-areas/truganina' },
    { label: 'Werribee', href: '/service-areas/werribee' }
  ]
};
