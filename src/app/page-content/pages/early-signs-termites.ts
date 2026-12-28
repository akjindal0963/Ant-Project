import { PageContent } from '../page-content.model';
import { offersPrePurchase } from '../../hidden-services';

export const page: PageContent = {
  label: 'Early signs of termites', parent: { label: 'Pest control guides', href: '/content/pest-control-guides' },
  title: 'Early signs of termites in your home', seoTitle: 'Early Signs of Termites in Your Home | A1 Termite & Pest Control',
  metaDescription: 'Learn to recognise possible termite warning signs including mud tubes, damaged timber and winged termites; know what to do and when to book a Melbourne termite inspection.',
  hero: {
    lead: 'Recognise potential termite warning signs and understand when professional timber pest assessment is needed.',
    text: 'If you suspect active termites, avoid disturbing evidence and arrange timely advice.',
    action: { label: 'Request a termite inspection', href: '#quote' }
  },
  sections: [
    {
      title: 'Four warning signs to look out for',
      blocks: [
        { type: 'text', text: 'Termites often remain concealed. These signs are potential indicators, not proof of an active infestation.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'Mud shelter tubes',
              body: ['Earth-like tunnels on foundations, brickwork or accessible internal surfaces may indicate subterranean termite activity. Do not break them open.']
            },
            {
              title: 'Damaged or hollow-sounding timber',
              body: ['Unusual weakness, hollow-sounding timber or internal damage may result from termites or another cause. Avoid opening affected material.']
            },
            {
              title: 'Winged termites or discarded wings',
              body: ['Swarming insects or clusters of shed wings indoors may warrant identification. Flying ants can be mistaken for termites; photograph evidence without disturbing it.']
            },
            {
              title: 'Changes to timber or wall finishes',
              body: ['Unexpected blistering, fine cracks, loose skirting or changes around moisture-prone areas may justify an assessment. These signs can have other causes, and not every infestation shows them.']
            }
          ]
        }
      ]
    },
    {
      title: 'Flying ants or termites?',
      blocks: [
        {
          type: 'text',
          text: 'Winged insects can be difficult to identify from a distance. The following are typical differences, not a substitute for inspection.'
        },
        {
          type: 'table', columns: ['Winged termite (typical)', 'Winged ant (typical)'],
          rows: [
            { label: 'Broad, relatively straight waist', value: 'Distinct narrow waist' },
            { label: 'Relatively straight or bead-like antennae', value: 'Bent or elbowed antennae' },
            { label: 'Two pairs of similar-length wings', value: 'Front wings often longer than hind wings' }
          ]
        },
        {
          type: 'text',
          text: 'If identification is uncertain, take a photo from a safe position and request professional assessment. [Read about ants](/services/ant-control).'
        }
      ]
    },
    {
      title: 'What to do if you suspect termites',
      blocks: [
        { type: 'text', text: 'Prompt assessment is more useful than trying to treat visible activity yourself.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'Leave evidence undisturbed',
              body: ['Do not break tubes open, remove damaged timber, open wall cavities or apply household insecticides to suspected activity.']
            },
            {
              title: 'Record the location',
              body: ['If safe, take photographs and make a note of the date, affected area and any previous termite management details.']
            },
            {
              title: 'Arrange an inspection',
              body: ['An appropriately qualified provider assesses accessible evidence, risk factors and inspection limitations.'],
              links: [{ label: 'Request a termite inspection', href: '/services/termite-inspections' }]
            }
          ],
          columns: 3
        },
        { type: 'text', text: 'Reference: [Victorian building authority termite advice](https://www.vba.vic.gov.au/consumers/guides/termites).' }
      ]
    },
    {
      title: 'Reduce termite risk around your property',
      blocks: [
        { type: 'text', text: 'Prevention and inspection play distinct roles; neither guarantees a building will remain termite-free.' },
        {
          type: 'cards',
          cards: [
            { title: 'Moisture and drainage', body: ['Address leaking plumbing, roof leaks and poor drainage; maintain suitable ventilation.'] },
            {
              title: 'Timber-to-ground contact',
              body: ['Avoid storing timber or cellulose materials against the building or under the house where appropriate.']
            },
            {
              title: 'Clear inspection zones',
              body: ['Keep accessible slab edges, vents and existing inspection zones visible; avoid bridging termite management systems with garden beds or stored materials.']
            },
            {
              title: 'Regular termite inspections',
              body: ['Arrange professional inspections every 12 months, especially in higher-risk areas, or sooner if recommended. A routine inspection is not a treatment.'],
              links: [{ label: 'Termite prevention', href: '/services/termite-prevention' }]
            }
          ]
        }
      ]
    },
    {
      title: 'Frequently asked questions',
      blocks: [
        { type: 'text', text: 'Answers to common questions about termite evidence, inspections and next steps.' },
        {
          type: 'faqs',
          items: [
            {
              question: 'Can termites be present without visible signs?',
              answer: ['Yes. Termite activity may be hidden inside timber or concealed parts of a building. No visible signs do not prove that termites are absent.']
            },
            {
              question: 'Should I spray suspected termites or pull out damaged timber?',
              answer: ['No. Leave suspected activity undisturbed and arrange a professional assessment rather than spraying or opening affected materials.']
            },
            {
              question: 'How often should I book a termite inspection?',
              answer: ['Victorian building guidance recommends professional inspections every 12 months, particularly in higher-risk areas. Follow building-specific advice where more frequent inspections are recommended.']
            },
            {
              question: 'What is the difference between termite inspection and treatment?',
              answer: ['An inspection looks for accessible evidence and risk factors, while treatment addresses identified activity or forms part of a building-specific management plan. An inspection alone does not prevent future attack.']
            },
            ...(offersPrePurchase ? [{
              question: 'What if I am buying a home?',
              answer: ['A pre-purchase timber pest inspection has a different purpose, reporting scope and limitations from active termite treatment. Discuss the required scope before purchase.']
            }] : [])
          ]
        },
        {
          type: 'panel', title: 'Have a question?',
          body: ['If you suspect termite activity, leave it undisturbed and speak with us about an inspection.'],
          actions: [{ label: 'Get a free quote', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }]
        }
      ]
    },
    {
      title: 'Related guides and services',
      blocks: [
        { type: 'text', text: 'Explore appropriate termite inspection, treatment and prevention services.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'Inspections and detection', body: [offersPrePurchase ? 'Arrange a timber pest assessment or discuss pre-purchase inspection needs.' : 'Arrange a timber pest assessment.'],
              links: [
                { label: 'Termite inspections', href: '/services/termite-inspections' },
                { label: 'Pre-purchase timber pest inspections', href: '/services/pre-purchase-inspection' }
              ]
            },
            {
              title: 'Treatment and prevention', body: ['Understand building-specific termite treatment and management options.'],
              links: [
                { label: 'Termite treatment', href: '/services/termite-treatment' },
                { label: 'Termite prevention', href: '/services/termite-prevention' }
              ]
            },
            {
              title: 'Additional pest advice', body: ['Explore practical guides and contact us about your property.'],
              links: [{ label: 'Other practical guides', href: '/content/pest-control-guides' }, { label: 'Contact us', href: '/content/contact-us' }]
            }
          ],
          columns: 3
        }
      ]
    },
    { blocks: [{ type: 'suburb-checker' }] }
  ],
  quote: {
    title: 'Concerned about possible termite activity?',
    text: ['Tell us where you have seen suspicious evidence. Leave affected areas undisturbed and arrange an appropriate professional inspection.'],
    formTitle: 'Request a free quote', formText: 'Tell us about your property and pest concerns.',
    formPrivacy: 'Read our [privacy policy](/privacy-policy).'
  }
};
