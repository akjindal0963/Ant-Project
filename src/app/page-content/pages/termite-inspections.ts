import { PageContent } from '../page-content.model';
import { offersPrePurchase } from '../../hidden-services';

export const page: PageContent = {
  label: 'Termite inspections', title: 'Termite inspections in Melbourne',
  seoTitle: 'Termite Inspections Melbourne | A1 Termite & Pest Control',
  metaDescription: 'Termite inspections in Melbourne for accessible areas, evidence of activity, risk conditions and clear report scope and limitations.',
  hero: {
    lead: 'Find signs of termite activity before damage goes unnoticed',
    text: 'A professional timber pest inspection can help identify evidence of termites, conditions that increase risk and areas that need further investigation. We agree the inspection and report scope before booking.',
    points: ['Melbourne property enquiries', 'Clear personalised quotes'],
    note: 'Specialist timber-pest work and reporting depend on the technician’s relevant Victorian authorisations and the agreed service scope.'
  },
  sections: [
    {
      title: 'Why choose A1 for termite inspections?',
      blocks: [
        {
          type: 'cards',
          cards: [
            { title: 'Licensed local technicians', body: ['Professional pest control across Melbourne.'] },
            { title: 'Thorough accessible-area inspection', body: ['Look for evidence of termites and risk conditions.'] },
            { title: 'Upfront pricing', body: ['Scope and price agreed before work.'] },
            { title: 'Findings & next steps', body: ['Discuss findings, limitations and recommendations.'] }
          ]
        }
      ]
    },
    {
      blocks: [
        {
          type: 'links', label: 'On this page',
          links: [
            { label: 'Treatment methods', href: '#methods' },
            { label: 'Our process', href: '#process' },
            { label: 'Pricing', href: '#pricing' },
            { label: 'Commercial', href: '#commercial' },
            { label: 'Before & after', href: '#preparation' },
            { label: 'Pest identification', href: '#species' },
            { label: 'FAQs', href: '#faqs' }
          ]
        }
      ]
    },
    {
      title: 'Find signs of termites before damage goes unnoticed',
      blocks: [
        { type: 'text', text: '**Know exactly what the termite inspection covers.**' },
        {
          type: 'text',
          text: 'A termite inspection assesses accessible areas for evidence of activity, timber damage and conditions conducive to attack. It does not guarantee that termites are absent behind finished walls or within concealed structural elements.'
        },
        {
          type: 'text',
          text: 'The property\'s construction changes what can be inspected. A raised timber subfloor, slab-on-ground house, inaccessible roof void or recent extension may each produce different limitations, which a useful report should describe.'
        },
        { type: 'text', text: 'Call [0406 161 308](tel:+61406161308) to discuss your site and confirm an appropriate scope before booking.' }
      ]
    },
    {
      title: 'Why early termite detection matters',
      blocks: [
        {
          type: 'cards',
          cards: [
            { title: 'Hidden activity', body: ['Termites can feed within concealed timber without obvious signs on the surface.'] },
            {
              title: 'Building damage',
              body: ['Undetected activity can damage timber; structural condition and repair require separate qualified assessment.']
            },
            {
              title: 'Moisture and entry routes',
              body: ['Leaks, timber-to-ground contact and inaccessible areas can increase risk or limit detection.']
            },
            { title: 'Better decisions', body: ['A documented inspection helps owners understand findings, limitations and the next steps.'] }
          ]
        },
        { type: 'actions', links: [{ label: 'Get a free quote', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }] }
      ]
    },
    {
      id: 'methods', title: 'What our termite inspection assesses',
      blocks: [
        {
          type: 'cards',
          cards: [
            {
              title: 'Accessible interior and exterior',
              body: ['Examine relevant timber, wall edges, external perimeter and other agreed accessible locations for visible evidence.']
            },
            { title: 'Subfloor and roof access', body: ['Inspect relevant areas where safe and accessible; restrictions must be recorded.'] },
            {
              title: 'Evidence and conducive conditions',
              body: ['Look for signs such as mud tubes, damaged timber and moisture-related conditions, while recognising concealed activity may not be visible.']
            },
            {
              title: 'Inspection aids and reporting',
              body: ['Any tools used must suit the scope; the report records observations, inaccessible areas and recommended further action.']
            },
            ...(offersPrePurchase ? [{
              title: 'Pre-purchase enquiries',
              body: ['Confirm whether a separate pre-purchase timber pest report is needed and its applicable scope before booking.']
            }] : [])
          ]
        }
      ]
    },
    {
      id: 'process', title: 'What’s included in our termite inspection process',
      blocks: [
        { type: 'text', text: 'A visual inspection and a termite treatment quote are two different services.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'Confirm the purpose of the inspection',
              body: [offersPrePurchase ? 'Establish whether it is for routine maintenance, suspicious activity or pre-purchase due diligence.' : 'Establish whether it is for routine maintenance or suspicious activity.'],
              more: {
                label: 'What this involves',
                text: ['Agree on the report type, building areas and appropriately qualified inspector before booking.']
              }
            },
            {
              title: 'Check safely accessible areas',
              body: ['Assess relevant interior, exterior, subfloor and roof-access areas as agreed.'],
              more: { label: 'What this involves', text: ['Tools may assist inspection but do not eliminate concealed-area limitations.'] }
            },
            {
              title: 'Document evidence and inaccessible areas',
              body: ['Record observed signs, conducive conditions and restrictions.'],
              more: { label: 'What this involves', text: ['A report should not imply a sealed wall or inaccessible subfloor was fully inspected.'] }
            },
            {
              title: 'Explain follow-up or referral',
              body: ['Identify where further investigation, monitoring or treatment assessment may be required.'],
              more: { label: 'What this involves', text: ['Structural adequacy is a separate building assessment if timber has been weakened.'] }
            }
          ],
          steps: true
        }
      ]
    },
    {
      id: 'pricing', title: 'Termite inspections pricing Melbourne',
      blocks: [
        {
          type: 'panel', title: 'Personalised service quote',
          body: [
            offersPrePurchase ? 'Tell us whether you need a routine inspection, a pre-purchase report or an assessment of suspected activity. We will confirm the inspection scope and price.' : 'Tell us whether you need a routine inspection or an assessment of suspected activity. We will confirm the inspection scope and price.',
            ['Purpose and report type', 'Property size and construction', 'Subfloor, roof and perimeter access', 'Any further investigation required'],
            'Pricing depends on the inspection purpose, property size, construction, access and report scope.',
            '**What will the quote include?** We explain the proposed work, total amount payable, whether GST applies and any preparation requirements.',
            '**What about follow-up?** Any recommended follow-up and its cost will be explained in your proposed quote.',
            '**Specialist requirements** Any specialist report requirements, further investigation and inspector availability will be confirmed before booking.',
            '*Prices start from $180. Specialist availability and authorisation where required are confirmed before booking. Note: Final prices will depend on the type of treatment, level of infestation, and size of the property.'
          ],
          actions: [{ label: 'Get a free quote', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }]
        }
      ]
    },
    {
      blocks: [
        {
          type: 'panel', tone: 'dark', title: 'Need help with termites?',
          body: ['Discuss your property and request a personalised quote.'],
          actions: [{ label: 'Call 0406 161 308', href: 'tel:+61406161308' }, { label: 'Get a free quote', href: '#quote' }]
        }
      ]
    },
    {
      id: 'commercial', title: 'Termite inspections for Melbourne businesses',
      blocks: [
        { type: 'text', text: 'Timber pest inspection enquiries for commercial buildings and managed properties' },
        {
          type: 'text',
          text: 'Termite activity and conducive conditions may be concealed within buildings. Inspection scope and access limitations should be clear before arranging a commercial timber pest report.'
        },
        {
          type: 'text',
          text: 'We can discuss inspection purpose, building type, access and reporting requirements. Inspector qualifications and availability are confirmed before booking.'
        },
        { type: 'actions', links: [{ label: 'Discuss your premises', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }] },
        {
          type: 'cards',
          cards: [
            { title: 'Commercial buildings and offices', body: ['Discuss relevant building areas and safely accessible inspection locations.'] },
            {
              title: 'Property managers and body corporates',
              body: ['Coordinate access, previous reports and inspection scope for managed properties.']
            },
            {
              title: 'Commercial property purchases',
              body: ['Discuss the required timber pest report separately from structural building inspections.']
            },
            {
              title: 'Routine inspections and reporting',
              body: ['Discuss future inspection intervals, documented findings and recommended next steps.']
            },
            {
              title: 'Flexible commercial appointments',
              body: ['Discuss your operating hours and site access when requesting a quote. After-hours and weekend appointments are subject to availability. Contact us to discuss your premises.']
            }
          ]
        },
        { type: 'links', links: [{ label: 'Explore commercial pest management', href: '/services/commercial-pest-control' }] }
      ]
    },
    {
      id: 'preparation', title: 'Prepare for a detailed termite inspection',
      blocks: [
        {
          type: 'text',
          text: 'Gather previous reports and make inspection areas accessible where safe, without disturbing suspected termite activity.'
        },
        {
          type: 'cards',
          cards: [
            {
              title: 'Before the visit',
              body: [
                [
                  'Make accessible subfloor, roof access and inspection areas available where safe.',
                  'Share previous termite reports and treatment records.',
                  'Point out suspected damage without disturbing active areas.',
                  'Advise of renovations, leaks and inaccessible spaces.'
                ]
              ]
            },
            {
              title: 'After the visit',
              body: [
                [
                  'Read the inspection findings and limitations carefully.',
                  'Address moisture and access recommendations.',
                  'Arrange further assessment of concealed or damaged areas where advised.',
                  'Discuss an appropriate future inspection schedule.'
                ]
              ]
            }
          ]
        },
        {
          type: 'panel', title: 'Reduce conditions that favour termites',
          body: [
            [
              '**Maintain drainage and ventilation:** Keep drainage and ventilation working.',
              '**Keep inspection areas visible:** Avoid untreated timber contact with soil.',
              '**Avoid timber against soil:** Repair leaks and moisture issues.',
              '**Keep earlier treatment records:** Arrange periodic inspections based on property risk and specialist advice.'
            ]
          ]
        }
      ]
    },
    {
      id: 'species', title: 'Know the signs and types of termite activity',
      blocks: [
        { type: 'text', text: 'These clues do not establish the full extent of any hidden infestation.' },
        {
          type: 'cards',
          cards: [
            { title: 'Mud shelter tubes', body: ['Protected termite travel galleries may be visible over foundations, walls or other surfaces.'] },
            { title: 'Timber changes', body: ['Hollow-sounding skirting, distorted joinery and damaged timber can warrant investigation.'] },
            { title: 'Moisture and access', body: ['Leaks, damp subfloors, poor drainage or timber touching soil can create conducive conditions.'] },
            {
              title: 'Previous systems',
              body: ['Management notices, old reports and bait or barrier records help establish inspection requirements.']
            }
          ]
        }
      ]
    },
    {
      title: 'Different inspections answer different questions',
      blocks: [
        { type: 'text', text: 'Confirming the report\'s purpose before booking avoids confusion about what the inspector can actually establish.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'Routine homeowner inspection',
              body: ['This is an opportunity to compare earlier termite reports, look for visible changes, check drainage and inspect accessible risk areas. A clear report records observed evidence and areas that could not be assessed. It also helps establish future inspection priorities.']
            },
            {
              title: 'Pre-purchase decision',
              body: ['A buyer may need an independent written timber pest assessment as well as a separate building inspection. Confirm the standard, scope, qualifications, reporting format and timing before signing contracts. A pest report cannot determine the structural safety of damaged timber.']
            },
            {
              title: 'Raised timber subfloor',
              body: ['Where access is safe and available, underfloor areas may allow closer inspection of joists, bearers, moisture and timber contact conditions. Restricted clearances, debris and unsafe access must be documented as limitations rather than treated as fully inspected.']
            },
            {
              title: 'Slab-on-ground and renovations',
              body: ['Concealed termite routes, garden beds against slab edges and later building works may alter visible inspection zones. Inspectors should review management notices and previous work where records are available. Detection tools assist but cannot eliminate concealed-area limitations.']
            }
          ]
        }
      ]
    },
    {
      title: 'Possible signs of concealed termites',
      blocks: [
        {
          type: 'text',
          text: 'Mud tubes, damaged timber and other suspicious evidence warrant professional assessment; concealed activity may not be visible.'
        },
        {
          type: 'cards',
          cards: [
            {
              title: 'Mud tubes',
              body: ['Protected galleries along foundations or masonry should not be broken open before professional assessment.']
            },
            { title: 'Timber that feels hollow', body: ['Internal damage may occur without large visible external holes.'] },
            { title: 'Persistent moisture', body: ['Leaks and wet subfloors increase conducive conditions and may need repair.'] },
            { title: 'Older management records', body: ['Past treatments and system notices matter when assessing current risk.'] }
          ]
        }
      ]
    },
    {
      title: 'Why DIY termite checks are not enough',
      blocks: [
        {
          type: 'text',
          text: 'Termites may remain concealed in inaccessible areas. A household check cannot establish the scope of an infestation. A qualified inspection can explain findings, limitations and further investigation.'
        },
        { type: 'subheading', text: 'Four qualities of a useful termite report.' },
        { type: 'text', text: 'A useful termite inspection explains findings, inaccessible areas, risk conditions and next steps.' },
        { type: 'text', text: 'Contact us to discuss an appropriate plan and the proposed scope for your property.' },
        {
          type: 'cards',
          cards: [
            { title: 'Defined scope', body: ['What the inspection includes and which report standard applies.'] },
            { title: 'Recorded limitations', body: ['What could not be accessed or seen.'] },
            { title: 'Evidence-based findings', body: ['Signs and conducive conditions rather than a blanket \'termite-free\' claim.'] },
            { title: 'Actionable follow-up', body: ['Next inspections, repairs or a separate treatment proposal.'] }
          ]
        }
      ]
    },
    {
      id: 'faqs', title: 'Frequently asked questions',
      blocks: [
        {
          type: 'faqs',
          items: [
            {
              question: 'How much does a termite inspection cost in Melbourne?',
              answer: ['Prices start from $180. Specialist availability and authorisation where required are confirmed before booking. Pricing depends on the inspection purpose, property size, construction, access and report scope. We confirm the scope and price before booking.']
            },
            { question: 'Does a termite inspection guarantee no termites?', answer: ['No. Termites may remain concealed within inaccessible areas.'] },
            {
              question: 'Is a pest inspection the same as a building inspection?',
              answer: ['No. They address different issues. Buyers may need separate reports.']
            },
            { question: 'What if active termites are found?', answer: ['Avoid disturbing the galleries and request professional assessment.'] },
            {
              question: 'Do you use thermal imaging?',
              answer: ['No tool should be assumed to be included. Ask for the actual inspection scope and methods.']
            },
            ...(offersPrePurchase ? [{
              question: 'Can you provide pre-purchase reports?',
              answer: ['The exact report scope, inspector qualifications and availability must be confirmed before booking.']
            }] : []),
            {
              question: 'How often do homes need termite inspections?',
              answer: ['Frequency varies by risk, existing systems and the inspecting professional’s advice.']
            }
          ]
        },
        {
          type: 'panel', title: 'Have a question?', body: ['Speak with our team or request your personalised quote.'],
          actions: [{ label: 'Get a free quote', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }]
        },
        {
          type: 'text',
          text: 'Technical reference: [official Australian or Victorian guidance](https://www.consumer.vic.gov.au/housing/buying-and-selling-property/buying-property/inspect-properties-before-you-buy).'
        }
      ]
    },
    {
      title: 'Professional termite inspections across Melbourne',
      blocks: [
        {
          type: 'text',
          text: 'We welcome residential and commercial termite inspections enquiries throughout metropolitan Melbourne. Specialist services and appointment availability are subject to confirmation.'
        },
        { type: 'suburb-checker' },
        { type: 'areas' }
      ]
    },
    {
      title: 'Other pest control services',
      blocks: [
        { type: 'text', text: 'Explore other treatment guides. Specialist availability and relevant authorisations are confirmed before booking.' },
        { type: 'other-services' }
      ]
    },
    {
      title: 'Related pest management and advice',
      blocks: [
        { type: 'text', text: 'Explore relevant services for homes and businesses.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'Commercial premises', body: ['Service planning and access can differ by industry.'],
              links: [
                { label: 'Property managers and strata', href: '/services/commercial-property-manager-pest-control' },
                { label: 'Warehouses and logistics', href: '/services/commercial-warehouse-pest-control' },
                { label: 'Offices and retail', href: '/services/commercial-office-retail-pest-control' },
                { label: 'Restaurants and cafes', href: '/services/commercial-restaurant-pest-control' },
                { label: 'Childcare centres', href: '/services/commercial-childcare-pest-control' },
                { label: 'Hotels and accommodation', href: '/services/commercial-hotel-pest-control' },
                { label: 'Schools and education', href: '/services/commercial-school-pest-control' },
                { label: 'Food manufacturing', href: '/services/commercial-food-manufacturing-pest-control' }
              ]
            },
            {
              title: 'Prepare for your visit', body: ['Understand preparation, aftercare and treatment scope before booking.'],
              links: [
                { label: 'Preparation guide', href: '/content/prepare-for-pest-control' },
                { label: 'Pricing and quotations', href: '/pricing' },
                { label: 'Pest advice and guides', href: '/content/pest-control-guides' },
                { label: 'Pest control cost guide', href: '/content/pest-control-cost-guide' }
              ]
            },
            {
              title: 'Ongoing protection', body: ['Discuss preventative monitoring where appropriate.'],
              links: [
                { label: 'Protection plans', href: '/content/pest-protection-plans' },
                { label: 'Residential services', href: '/services/residential-pest-control' },
                { label: 'Commercial pest management', href: '/services/commercial-pest-control' },
                { label: 'Service commitment', href: '/content/service-commitment' },
                { label: 'How often to arrange pest control', href: '/content/how-often-pest-control' }
              ]
            }
          ],
          columns: 3
        }
      ]
    }
  ],
  quote: {
    title: 'Request a termite inspection quote',
    text: ['Tell us if you are buying a property, have found suspicious activity or need a routine inspection. We will confirm the inspection and report scope.'],
    small: ['Personalised quotes across metropolitan Melbourne.', 'Appointments and service scope subject to confirmation.'],
    asideTitle: 'Tell us about your pest problem',
    aside: [
      'We will discuss your site, explain the next step and confirm the proposed quote before any work.',
      'Use the form on this page or call us directly.'
    ],
    formTitle: 'Request your pest control quote', formText: 'Leave your details and we’ll contact you to discuss your enquiry.',
    formCall: 'Prefer to talk? [Call 0406 161 308](tel:+61406161308)',
    formPrivacy: 'We use your details to respond to your enquiry. Read our [privacy policy](/privacy-policy).',
    service: 'Termite Inspections'
  },
  related: [
    { label: 'Termite treatment', href: '/services/termite-treatment' },
    { label: 'Termite prevention', href: '/services/termite-prevention' },
    { label: 'Management systems', href: '/services/termite-barriers' },
    { label: 'Pre-purchase inspection', href: '/services/pre-purchase-inspection' }
  ]
};
