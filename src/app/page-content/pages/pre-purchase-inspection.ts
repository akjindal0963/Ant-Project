import { PageContent } from '../page-content.model';

export const page: PageContent = {
  pageNumber: 24, label: 'Pre-purchase Timber Pest Inspections', title: 'Pre-Purchase Timber Pest Inspection Melbourne',
  seoTitle: 'Pre-Purchase Timber Pest Inspection Melbourne | A1 Termite & Pest Control',
  metaDescription: 'Pre-purchase timber pest inspections for Melbourne properties, with a clearly agreed inspection scope, limitations and reporting.',
  hero: {
    lead: 'Enquire about timber pest inspections before buying a property, including inspection scope, limitations and reporting.',
    text: 'Specialist availability, credentials and inspection scope are confirmed before accepting a booking.'
  },
  sections: [
    {
      title: 'Why choose A1 for a pre-purchase timber pest inspection?',
      blocks: [
        { type: 'text', text: 'A timber pest inspection is distinct from a building or structural inspection.' },
        {
          type: 'cards',
          cards: [
            { title: 'Buyer-Focused Service', body: ['Discuss property details, purchase deadlines, access and any known timber pest history.'] },
            {
              title: 'Clear Inspection Scope & Pricing',
              body: ['Confirm price, inspector authorisation, applicable standard, accessible areas, report scope and limitations before booking.']
            },
            {
              title: 'Findings & Next Steps',
              body: ['If activity or conducive conditions are identified, discuss further investigation or treatment with an appropriately qualified provider.'],
              links: [{ label: 'Termite inspections', href: '/services/termite-inspections' }]
            }
          ],
          columns: 3
        }
      ]
    },
    {
      title: 'Important inspection limitations',
      blocks: [
        {
          type: 'text',
          text: 'Concealed areas and inaccessible spaces can limit findings; an inspection cannot guarantee absence of hidden activity.'
        },
        {
          type: 'cards',
          cards: [
            { title: 'Access', body: ['Confirm access to roof, subfloor and other relevant areas with the selling agent.'] },
            { title: 'Separate building assessment', body: ['Arrange a separate qualified building inspection if needed.'] },
            { title: 'Timing', body: ['Ask about report timing and any purchase contract requirements before confirming a booking.'] }
          ],
          columns: 3
        }
      ]
    },
    {
      title: 'Properties and buyers we assist',
      blocks: [
        { type: 'text', text: 'Agree the inspection scope and access arrangements before committing to a booking.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'Residential purchases',
              body: ['Houses, townhouses and other residential properties, subject to access and inspection suitability.']
            },
            { title: 'Investment properties', body: ['Discuss property history, tenant access and any relevant purchase deadlines.'] },
            {
              title: 'Commercial property acquisitions',
              body: ['Confirm the premises, specialist inspection suitability and reporting requirements before acceptance.']
            }
          ],
          columns: 3
        }
      ]
    },
    {
      title: 'What a timber pest inspection can assess',
      blocks: [
        { type: 'text', text: 'The written scope determines which accessible areas and timber pest concerns are included.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'Accessible timber and structures',
              body: ['Look for visible evidence of timber pest activity and damage within the agreed inspection scope.']
            },
            {
              title: 'Moisture and conducive conditions',
              body: ['Assess accessible conditions that may contribute to timber pest risk, including moisture and timber-to-ground contact.']
            },
            {
              title: 'Roof and subfloor access',
              body: ['Confirm safe, accessible inspection areas and report limitations where access is restricted.']
            }
          ],
          columns: 3
        }
      ]
    },
    {
      title: 'Our pre-purchase inspection process',
      blocks: [
        { type: 'text', text: 'Coordinate timing, scope and report requirements before the property purchase deadline.' },
        {
          type: 'cards',
          cards: [
            { title: 'Confirm property details', body: ['Provide the address, property type, agent contact and relevant contract timing.'] },
            {
              title: 'Agree scope and access',
              body: ['Confirm inspector authorisation, applicable standard, accessible areas, limitations and quotation.']
            },
            {
              title: 'Carry out the agreed inspection',
              body: ['Assess accessible areas within the confirmed scope and document relevant observations.']
            },
            { title: 'Review the report', body: ['Discuss findings, limitations, recommended further assessment and any treatment options.'] }
          ],
          numbered: true
        }
      ]
    },
    {
      title: 'Pre-purchase inspection quotations',
      blocks: [
        {
          type: 'text',
          text: 'Specialist inspections are individually quoted. Confirm the applicable scope, qualifications and report requirements before booking.'
        },
        {
          type: 'cards',
          cards: [
            {
              title: 'Property size and layout',
              body: ['The building type, accessible roof or subfloor areas and other site conditions influence the quotation.']
            },
            { title: 'Access and deadlines', body: ['Provide the selling agent\'s access arrangements and any relevant purchase deadlines.'] },
            {
              title: 'Separate inspection services',
              body: ['A timber pest assessment does not replace a building or structural inspection. Arrange additional specialist assessments where needed.']
            }
          ],
          columns: 3
        }
      ]
    },
    {
      title: 'Frequently asked questions',
      blocks: [
        { type: 'text', text: 'Useful information before arranging a service.' },
        {
          type: 'faqs',
          items: [
            {
              question: 'Is a timber pest inspection the same as a building inspection?',
              answer: ['No. A timber pest inspection has its own scope and limitations and is distinct from a structural or general building inspection.']
            },
            {
              question: 'Can an inspection guarantee there are no termites?',
              answer: ['No. Concealed or inaccessible activity may not be detected. The report should explain inspection limitations and relevant recommendations.']
            },
            {
              question: 'What areas are inspected?',
              answer: ['Accessible areas included in the agreed scope may include timber, roof spaces, subfloor spaces and relevant external conditions, where safe access is available.']
            },
            {
              question: 'When should I book the inspection?',
              answer: ['Arrange it early enough to coordinate access and meet any relevant purchase contract deadlines. Confirm report timing before booking.']
            },
            {
              question: 'What if timber pest activity is found?',
              answer: ['Review the findings and obtain advice on any further investigation, treatment or building assessment before making a purchase decision.']
            },
            {
              question: 'Do you cover my suburb?',
              answer: [
                'We welcome enquiries across metropolitan Melbourne. Check your suburb below or contact us to confirm service availability.',
                '[Search your suburb](#suburb-checker)'
              ]
            }
          ]
        },
        {
          type: 'panel', title: 'Have a question?', body: ['Speak with our team or request your personalised quote.'],
          actions: [{ label: 'Get a free quote', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }]
        }
      ]
    },
    {
      title: 'Pest control service areas across Melbourne',
      blocks: [
        { type: 'text', text: 'Explore our 32 local service pages, grouped by Melbourne region.' },
        { type: 'areas' },
        {
          type: 'links',
          links: [{ label: 'View all service areas', href: '/content/service-areas' }, { label: 'Search your suburb', href: '#suburb-checker' }]
        }
      ]
    },
    {
      title: 'Other pest control services',
      blocks: [
        { type: 'text', text: 'Explore other treatment guides. Specialist availability and relevant authorisations are confirmed before booking.' },
        { type: 'other-services' },
        {
          type: 'links',
          links: [{ label: 'Early signs of termites', href: '/content/early-signs-termites' }, { label: 'Contact us', href: '/content/contact-us' }]
        }
      ]
    },
    { blocks: [{ type: 'suburb-checker' }] },
    {
      title: 'Related timber pest services and advice',
      blocks: [
        {
          type: 'text',
          text: 'Understand the difference between inspecting a property before purchase, managing active termites and planning future protection.'
        },
        {
          type: 'cards',
          cards: [
            {
              title: 'Termite inspection and treatment',
              body: ['An inspection identifies accessible evidence and risk conditions; treatment is a separate service based on findings.'],
              links: [
                { label: 'Termite inspections', href: '/services/termite-inspections' },
                { label: 'Termite treatment', href: '/services/termite-treatment' }
              ]
            },
            {
              title: 'Property owners and managers',
              body: ['Coordinate access, report requirements and next steps with the relevant parties.'],
              links: [
                { label: 'Property managers and strata', href: '/services/commercial-property-manager-pest-control' },
                { label: 'Residential pest control', href: '/services/residential-pest-control' }
              ]
            },
            {
              title: 'Prevention and pricing', body: ['Review inspection limitations and ask for a quote that specifies the scope.'],
              links: [
                { label: 'Termite prevention', href: '/services/termite-prevention' },
                { label: 'Early signs of termites', href: '/content/early-signs-termites' },
                { label: 'Pricing', href: '/pricing' }
              ]
            }
          ],
          columns: 3
        }
      ]
    }
  ],
  quote: {
    title: 'Request your personalised pest control quote',
    text: ['Tell us about the pest, property and suburb. We confirm the treatment scope, availability and price before booking.'],
    formTitle: 'Request a free quote', formText: 'Tell us about your property and pest concerns.',
    formPrivacy: 'Read our [privacy information](/content/privacy-policy).', service: 'Pre-purchase Timber Pest Inspections'
  },
  related: [{ label: 'Termite inspections', href: '/services/termite-inspections' }, { label: 'Contact', href: '/contact' }]
};
