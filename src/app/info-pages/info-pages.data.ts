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
