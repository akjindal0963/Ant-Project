import { PageContent } from '../page-content.model';

export const page: PageContent = {
  label: 'Preparing for pest control', parent: { label: 'Pest control guides', href: '/content/pest-control-guides' },
  title: 'How to Prepare for Pest Control', seoTitle: 'How to Prepare for Pest Control | A1 Termite & Pest Control',
  metaDescription: 'Use A1\'s pest control preparation and aftercare checklist for Melbourne homes and businesses, including food, children, pets and pest-specific precautions.',
  hero: {
    lead: 'Prepare your property, protect sensitive occupants and know what to expect before and after a pest control appointment.',
    text: 'Your technician will give instructions matched to the pest, property, product and treatment method.',
    action: { label: 'Ask about treatment preparation', href: '#quote' }
  },
  sections: [
    {
      title: 'Your pest control preparation checklist',
      blocks: [
        {
          type: 'text',
          text: 'Use this general checklist alongside the instructions for your particular treatment. Do not assume every preparation step applies to every service.'
        },
        {
          type: 'cards',
          cards: [
            {
              title: 'Before your appointment',
              body: [
                [
                  'Tell the technician which pest you suspect and where you have seen activity.',
                  'Mention children, pregnancy, allergies or other sensitive occupants, pets, aquariums and recent pesticide use.',
                  'Remove or cover exposed food, utensils, toothbrushes, toys, bedding and pet items as specifically instructed.',
                  'Provide access to the agreed rooms and inspection areas; move furniture or stored items only if instructed.',
                  'Arrange temporary relocation of occupants or pets if the planned treatment requires it.',
                  'Follow the written pest-specific preparation instructions provided before the visit.'
                ]
              ]
            },
            {
              title: 'After the appointment',
              body: [
                [
                  'Follow the technician\'s instructions and applicable product-label re-entry and ventilation requirements.',
                  'Keep people and animals away from treated areas for the specified period.',
                  'Follow treatment-specific cleaning advice; food-contact surfaces and utensils must be safe before reuse.',
                  'Observe pest activity and report concerns instead of applying additional products without advice.',
                  'Keep monitoring or bait placements undisturbed unless instructed otherwise.',
                  'Record any follow-up advice, scope and recommended next visit.'
                ]
              ]
            }
          ]
        },
        {
          type: 'text',
          text: 'Precautions vary by product and method. There is no universal re-entry period. See [Victorian Department of Health pesticide precautions](https://www.health.vic.gov.au/environmental-health/pesticide-classes-and-associated-hazards).'
        }
      ]
    },
    {
      title: 'Preparation for different pest services',
      blocks: [
        { type: 'text', text: 'The exact steps depend on identification, affected areas and the agreed service.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'General pests',
              body: ['Clear the agreed areas, tell us about sensitive occupants and pets, and protect personal items as instructed.'],
              links: [{ label: 'General pest control', href: '/services/general-pest-control' }]
            },
            {
              title: 'German cockroaches',
              body: ['Discuss kitchen and cupboard access, food storage and any items that should be removed or protected. Avoid household sprays that may interfere with the treatment plan.'],
              links: [{ label: 'Cockroach control', href: '/services/cockroach-control' }]
            },
            {
              title: 'Bed bugs',
              body: ['Do not move potentially infested items into unaffected rooms. Follow the specific instructions on bedding, clothing, storage and laundry before moving belongings.'],
              links: [{ label: 'Bed bug treatment', href: '/services/bed-bug-control' }]
            },
            {
              title: 'Fleas and ticks',
              body: ['Discuss pet access and veterinary treatment of pets separately; prepare flooring, bedding and outdoor access according to the instructions.'],
              links: [{ label: 'Flea and tick control', href: '/services/flea-control' }]
            },
            {
              title: 'Rodents',
              body: ['Tell us where you have observed evidence and keep children and pets away from suspected contamination and any monitoring devices. Follow professional advice for cleaning and access.'],
              links: [{ label: 'Rodent control', href: '/services/rodent-control' }]
            },
            {
              title: 'Termite inspections',
              body: ['Do not break open suspected galleries, spray suspected termites or remove affected timber. Arrange access to relevant inspection areas without disturbing evidence.'],
              links: [{ label: 'Termite inspections', href: '/services/termite-inspections' }]
            }
          ]
        }
      ]
    },
    {
      title: 'Preparing a commercial site',
      blocks: [
        { type: 'text', text: 'Coordinate service around operations, food safety, access and agreed records.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'Food preparation areas',
              body: ['Protect food, packaging, utensils and food-contact surfaces as instructed; coordinate the service outside sensitive operations where appropriate.']
            },
            {
              title: 'Staff and site access',
              body: ['Notify the authorised staff, arrange access to agreed areas and discuss safety, occupancy, sensitive equipment and contractor induction requirements.']
            },
            {
              title: 'Records and aftercare',
              body: ['Agree required service records, inspections, device locations and any cleaning or re-entry instructions before work begins.'],
              links: [{ label: 'Commercial services', href: '/services/commercial-pest-control' }]
            }
          ],
          columns: 3
        }
      ]
    },
    {
      title: 'Frequently asked questions',
      blocks: [
        { type: 'text', text: 'Answers to common questions about treatment preparation, occupants, pets and aftercare.' },
        {
          type: 'faqs',
          items: [
            {
              question: 'Do I have to leave the house during treatment?',
              answer: ['It depends on the product and method, treatment area and occupant sensitivities. Follow the technician\'s specific directions and product-label requirements. Do not assume a set number of hours applies to all services.']
            },
            {
              question: 'What if I have a dog, cat, bird or fish tank?',
              answer: ['Tell us before the appointment. The treatment and site requirements determine whether and how animals, tanks and pet items should be protected or relocated.']
            },
            {
              question: 'Should I clean immediately after treatment?',
              answer: ['Ask which surfaces can be cleaned and when. Follow treatment-specific cleaning advice and ensure food-contact surfaces are suitable for use.']
            },
            {
              question: 'Can I use my own insect spray after a pest control service?',
              answer: ['Do not apply additional products to treated areas unless advised. Additional products may introduce exposure risks or interfere with the agreed management method.']
            }
          ]
        },
        {
          type: 'panel', title: 'Have a question?', body: ['Contact us about preparation requirements before your appointment.'],
          actions: [{ label: 'Get a free quote', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }]
        }
      ]
    },
    {
      title: 'Related guides and services',
      blocks: [
        { type: 'text', text: 'Find practical guidance about booking, preparation and ongoing pest management.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'Your pest control appointment', body: ['Understand our service scope, aftercare and quotation options.'],
              links: [
                { label: 'What to expect from A1', href: '/content/service-commitment' },
                { label: 'Pest control cost guide', href: '/content/pest-control-cost-guide' }
              ]
            },
            {
              title: 'Ongoing pest protection', body: ['Plan reviews and ongoing service arrangements where appropriate.'],
              links: [
                { label: 'Treatment frequency', href: '/content/how-often-pest-control' },
                { label: 'Protection plans', href: '/content/pest-protection-plans' }
              ]
            },
            {
              title: 'Explore pest advice', body: ['Find additional guidance and pest-specific service information.'],
              links: [{ label: 'All pest advice', href: '/content/pest-control-guides' }, { label: 'Explore pest control services', href: '/services' }]
            }
          ],
          columns: 3
        }
      ]
    },
    { blocks: [{ type: 'suburb-checker' }] }
  ],
  quote: {
    title: 'Have questions before your appointment?',
    text: ['Let us know about your pest concerns, property access, children, pets or sensitive occupants so we can discuss appropriate preparation.'],
    formTitle: 'Request a free quote', formText: 'Tell us about your property and pest concerns.',
    formPrivacy: 'Read our [privacy information](/content/privacy-policy).'
  }
};
