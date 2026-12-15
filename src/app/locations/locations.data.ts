export interface ServiceArea {
  slug: string;
  name: string;
  region: string;
  intro: string;
  focus: string;
}

export const serviceAreas: ServiceArea[] = [
  {
    slug: 'melton', name: 'Melton', region: 'Western Melbourne',
    intro: 'Tell us the Melton property address and what you have noticed. We will confirm current availability and explain the appropriate next step before arranging a visit.',
    focus: 'For a useful quote, share the property type, the pest or signs of activity, and any access or timing details.'
  },
  {
    slug: 'caroline-springs', name: 'Caroline Springs', region: 'Western Melbourne',
    intro: 'If you are looking for pest control in Caroline Springs, send the address along with the pest concern. We can confirm whether the location is within the current service area.',
    focus: 'A photo can help describe what you have seen. We will let you know if an on site assessment is needed.'
  },
  {
    slug: 'tarneit', name: 'Tarneit', region: 'Western Melbourne',
    intro: 'For a Tarneit property, include where the activity is occurring and when you first noticed it. A1 can then confirm availability and discuss a suitable inspection or treatment.',
    focus: 'Mention any children, pets, business hours or preparation needs so these can be discussed before booking.'
  },
  {
    slug: 'truganina', name: 'Truganina', region: 'Western Melbourne',
    intro: 'Contact us with your Truganina address and pest concern. Service availability is confirmed for each enquiry, along with the work and price before treatment begins.',
    focus: 'For business premises, include operating hours, access requirements and whether you are seeking a one off visit or ongoing support.'
  },
  {
    slug: 'werribee', name: 'Werribee', region: 'Western Melbourne',
    intro: 'If you need pest control in Werribee, tell us which pest you have noticed and the property address. We will confirm availability and help you choose the right next step.',
    focus: 'If you are unsure which pest is present, describe its appearance and location or include a photo with your enquiry.'
  }
];
