export interface InfoSection {
  heading: string;
  body: string;
}

export interface InfoPageData {
  title: string;
  eyebrow: string;
  intro: string;
  description: string;
  sections: InfoSection[];
  action: string;
  actionPath: string;
  actionFragment?: string;
}

export const infoPages: Record<string, InfoPageData> = {
  about: {
    title: 'Pest control with a clear plan.',
    eyebrow: 'ABOUT A1',
    intro: 'A1 Termite & Pest Control helps Melbourne homes and businesses understand the pest problem, the treatment options and what happens next.',
    description: 'Learn how A1 approaches pest and termite concerns across Melbourne.',
    sections: [
      { heading: 'Understand the activity', body: 'We begin with what you have noticed, where it is happening and the conditions around the property. An inspection may be recommended when more information is needed.' },
      { heading: 'Explain the recommendation', body: 'The recommended service, preparation, price and any relevant limitations are discussed before treatment begins.' },
      { heading: 'Share practical aftercare', body: 'After service, we explain what to expect and provide relevant prevention or follow up advice for the agreed work.' }
    ],
    action: 'Explore pest services', actionPath: '/services'
  },
  contact: {
    title: 'Tell us what you have noticed.',
    eyebrow: 'CONTACT A1',
    intro: 'Call A1 Termite & Pest Control to discuss a pest concern, ask about a service or check availability for your Melbourne address.',
    description: 'Contact A1 Termite & Pest Control about a Melbourne pest concern.',
    sections: [
      { heading: 'Call our team', body: 'Phone 0406 161 308 to talk through the pest, the property and possible appointment options.' },
      { heading: 'Prepare a few details', body: 'The suburb, property type, where you are seeing activity and any timing or access requirements help us understand your enquiry.' },
      { heading: 'Get a quote', body: 'We confirm availability and explain the service and price before chargeable treatment begins.' }
    ],
    action: 'Go to the quote form', actionPath: '/', actionFragment: 'quote'
  },
  privacy: {
    title: 'Privacy information.',
    eyebrow: 'PRIVACY',
    intro: 'This website preview includes enquiry forms for layout review. The forms currently do not send or store the information entered.',
    description: 'How the A1 Termite & Pest Control website preview handles enquiry information.',
    sections: [
      { heading: 'Website quote forms', body: 'The quote forms are preview only. Submitting a form displays an on page notice and does not transmit or save the entered details.' },
      { heading: 'Phone enquiries', body: 'If you call A1, information you choose to share can be used to discuss your pest concern, service availability and quote.' },
      { heading: 'Before forms are connected', body: 'If a live email, CRM or booking service is added, this notice should be updated to explain what information is collected, how it is used, and how to ask about it.' }
    ],
    action: 'Contact A1 by phone', actionPath: 'tel:+61406161308'
  },
  terms: {
    title: 'Website and service information.',
    eyebrow: 'TERMS & SERVICE INFORMATION',
    intro: 'Website information is a starting point for a conversation. Service scope, price, preparation and availability are confirmed for each property before work begins.',
    description: 'Information about quotes and pest services described on the A1 website.',
    sections: [
      { heading: 'Service recommendations', body: 'Treatment recommendations depend on the pest, property conditions and information available. An inspection may be needed before a suitable plan can be confirmed.' },
      { heading: 'Quotes and appointments', body: 'An enquiry does not reserve an appointment. A1 confirms current availability, agreed work and price with the customer before treatment.' },
      { heading: 'Treatment and aftercare', body: 'Follow the preparation and aftercare instructions provided for the service arranged. Any follow up or warranty terms are confirmed as part of the individual quote.' }
    ],
    action: 'Call 0406 161 308', actionPath: 'tel:+61406161308'
  },
  'not-found': {
    title: 'This page is not here.',
    eyebrow: 'PAGE NOT FOUND',
    intro: 'The link may have changed. Browse pest services or return to the A1 home page to find what you need.',
    description: 'The requested A1 Termite & Pest Control page could not be found.',
    sections: [
      { heading: 'Browse services', body: 'Explore pest control, termite and property service information in the Services directory.' },
      { heading: 'Check service areas', body: 'View selected Melbourne service area information and contact A1 to confirm availability for an address.' }
    ],
    action: 'Browse pest services', actionPath: '/services'
  }
};
