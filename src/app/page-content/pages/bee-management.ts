import { PageContent } from '../page-content.model';

export const page: PageContent = {
  label: 'Bee management', title: 'Bee management in Melbourne',
  seoTitle: 'Bee Management Melbourne | A1 Termite & Pest Control',
  metaDescription: 'Bee swarm and hive enquiries in Melbourne. Identification, safe access and bee management options.',
  hero: {
    lead: 'Found a bee swarm or established hive?',
    text: 'We can discuss what you are seeing and help establish the appropriate next step. Whether bees can be relocated depends on identification and safe access.',
    points: ['Melbourne property enquiries', 'Clear personalised quotes']
  },
  sections: [
    {
      title: 'Why choose A1 for bee management?',
      blocks: [
        {
          type: 'cards',
          cards: [
            { title: 'Melbourne-based service', body: ['Local enquiries for homes and businesses.'] },
            { title: 'Responsible bee assessment', body: ['Assess activity and suitable management options.'] },
            { title: 'Upfront pricing', body: ['Scope and price agreed before work.'] },
            { title: 'Appropriate next steps', body: ['Discuss relocation or removal where appropriate.'] }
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
      title: 'Identify the source of bee activity',
      blocks: [
        { type: 'text', text: '**Honey bees are pollinators. Swarm collection needs care and the right equipment.**' },
        {
          type: 'text',
          text: 'Honey bee swarms often cluster temporarily in a tree or on a fence while scout bees look for a new nesting site. In Victoria this commonly occurs in spring. A settled colony inside a roof or wall cavity is a different, more complex removal problem.'
        },
        {
          type: 'text',
          text: 'The safest first response is to keep people and pets away, avoid disturbing the insects and contact us.'
        }
      ]
    },
    {
      title: 'When bee activity needs attention',
      blocks: [
        {
          type: 'cards',
          cards: [
            { title: 'Busy entrances', body: ['A colony beside a doorway or play area can create a risk of accidental contact.'] },
            {
              title: 'Established cavity colonies',
              body: ['Regular traffic into a wall or roof may indicate an established hive rather than a passing swarm.']
            },
            { title: 'Sting risk', body: ['Keep people and pets away, especially anyone with a known severe allergy. Do not disturb the bees.'] }
          ],
          columns: 3
        },
        { type: 'actions', links: [{ label: 'Get a free quote', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }] }
      ]
    },
    {
      id: 'methods', title: 'Bee assessment and management options',
      blocks: [
        {
          type: 'cards',
          cards: [
            { title: 'Swarm identification', body: ['Distinguish a temporary cluster from established hive activity or another insect.'] },
            {
              title: 'Live-bee relocation',
              body: ['Where relocation is feasible, we can collect and move the bees.']
            },
            {
              title: 'Established hive assessment',
              body: ['We assess access, comb removal and any building work before quoting.']
            },
            {
              title: 'Prevention after clearance',
              body: ['Repair entry gaps only once the cavity is confirmed clear and the work can be carried out safely.']
            }
          ]
        }
      ]
    },
    {
      id: 'process', title: 'What happens next with bee management',
      blocks: [
        {
          type: 'cards',
          cards: [
            {
              title: 'Observe from a safe distance',
              body: ['Photograph the activity without approaching a swarm or opening a cavity.'],
              more: {
                label: 'What this involves',
                text: ['Tell us whether insects are clustered outside or consistently entering the same structural opening.']
              }
            },
            {
              title: 'Keep people away', body: ['Restrict access for children, pets and anyone at high risk from stings.'],
              more: { label: 'What this involves', text: ['Never hose, smoke, spray, strike or block the entrance of an active colony.'] }
            },
            {
              title: 'Arrange relocation or removal',
              body: ['Live swarm collection may be possible when access and conditions allow.'],
              more: {
                label: 'What this involves',
                text: ['Established colonies in walls can require building access and a more involved removal plan. Fees vary with access and the work required.']
              }
            },
            {
              title: 'Confirm the site is clear before repairs',
              body: ['Any access-point repair should follow confirmation that an occupied colony has been appropriately managed.'],
              more: {
                label: 'What this involves',
                text: ['Sealing active bees inside can force them into occupied rooms or cause animal welfare problems.']
              }
            }
          ],
          steps: true
        }
      ]
    },
    {
      id: 'pricing', title: 'Bee management pricing Melbourne',
      blocks: [
        {
          type: 'panel', title: 'Personalised service quote',
          body: [
            'Describe where the bees are gathering or entering the building. We can discuss the appropriate next step.',
            ['Swarm or established hive', 'Height and access to the colony', 'Appointment availability', 'Any building work required'],
            'Pricing depends on whether the bees are a temporary swarm or established hive, access and the work required.',
            '**What will the quote include?** We explain the proposed work, total amount payable, whether GST applies and any preparation requirements.',
            '**What about follow-up?** Any recommended follow-up and its cost will be explained in your proposed quote.',
            '*Prices start from $180. Note: Final prices will depend on the type of treatment, level of infestation, and size of the property.'
          ],
          actions: [{ label: 'Get a free quote', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }]
        }
      ]
    },
    {
      blocks: [
        {
          type: 'panel', tone: 'dark', title: 'Need help with bees?',
          body: ['Discuss your property and request a personalised quote.'],
          actions: [{ label: 'Call 0406 161 308', href: 'tel:+61406161308' }, { label: 'Get a free quote', href: '#quote' }]
        }
      ]
    },
    {
      id: 'commercial', title: 'Bee management for Melbourne businesses',
      blocks: [
        { type: 'text', text: 'Bee swarm and hive enquiries for commercial premises, schools and managed properties' },
        {
          type: 'text',
          text: 'Bee activity near entrances, playgrounds or staff areas may create a contact risk. Identification helps determine whether the insects are a temporary swarm or an established colony.'
        },
        {
          type: 'text',
          text: 'We can discuss location and access conditions and the appropriate management options.'
        },
        { type: 'actions', links: [{ label: 'Discuss your premises', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }] },
        {
          type: 'cards',
          cards: [
            {
              title: 'Restaurants, cafes and outdoor venues',
              body: ['Keep customers away from active swarms or hive entrances and contact us for advice.']
            },
            {
              title: 'Offices, retail stores and warehouses',
              body: ['Report bees gathering around rooflines, loading areas or wall openings without disturbing the colony.']
            },
            { title: 'Schools and childcare centres', body: ['Keep children away from affected areas while appropriate assistance is arranged.'] },
            {
              title: 'Managed properties and prevention',
              body: ['Once the colony is cleared, discuss inspection of access gaps and practical prevention measures.']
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
      id: 'preparation', title: 'Before you contact us',
      blocks: [
        { type: 'text', text: 'Keep people and pets clear and observe the bees from a safe distance; do not disturb the swarm or hive.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'Before the visit',
              body: [
                [
                  'Keep children and pets away from the affected area.',
                  'Do not spray, block the entrance or attempt to remove a swarm.',
                  'Photograph from a safe distance if possible.',
                  'Tell us if anyone on site has a known severe sting allergy.'
                ]
              ]
            },
            {
              title: 'After the visit',
              body: [
                [
                  'Follow the agreed advice for access and any temporary exclusion zone.',
                  'Do not seal an active entrance until removal is confirmed.',
                  'Address structural openings only after the colony has been managed.',
                  'Contact emergency services if someone develops symptoms of anaphylaxis.'
                ]
              ]
            }
          ]
        },
        {
          type: 'panel', title: 'Reduce unwanted hive access after the colony is cleared',
          body: [
            [
              '**Check cavities after clearance:** Inspect cavities and openings once unoccupied.',
              '**Reduce exposed sweet foods:** Avoid leaving accessible food or sugary waste near outdoor dining areas.',
              '**Maintain exterior openings:** Keep outdoor bins closed and clean.',
              '**Observe returning bee traffic:** Seek identification early rather than disturbing the insects.'
            ]
          ]
        }
      ]
    },
    {
      id: 'species', title: 'Know the difference between swarms and established hives',
      blocks: [
        { type: 'text', text: 'The difference determines urgency, access and the right response.' },
        {
          type: 'cards',
          cards: [
            { title: 'Temporary honey bee swarm', body: ['A clustered group resting on a branch or fence may move on naturally over hours or days.'] },
            {
              title: 'Established hive in a cavity',
              body: ['Repeated flights into one roof or wall opening can indicate a permanent colony and possible comb inside.']
            },
            { title: 'Wasps near food or rubbish', body: ['Yellow-and-black insects visiting outdoor meals may be European wasps rather than bees.'] },
            { title: 'Human safety concerns', body: ['Stings can cause severe allergic reactions, particularly if a colony is disturbed.'] }
          ]
        }
      ]
    },
    {
      title: 'Is it a passing swarm or a hive?',
      blocks: [
        { type: 'text', text: 'Look for a cluster outdoors or bees repeatedly entering the same opening, without approaching them.' },
        {
          type: 'cards',
          cards: [
            { title: 'Cluster on a branch', body: ['A swarm may rest temporarily while scout bees search for shelter.'] },
            { title: 'Traffic into a wall', body: ['Repeated bees entering one opening can indicate an established colony.'] },
            { title: 'Visible comb', body: ['A built hive may require experienced handling and structural access work.'] },
            { title: 'Stinging risk', body: ['Keep people with known severe allergies well away from activity.'] }
          ]
        }
      ]
    },
    {
      title: 'Why DIY bee removal can be unsafe',
      blocks: [
        {
          type: 'text',
          text: 'Disturbing or blocking a colony can expose people to stings. Have the colony assessed before removal or exclusion.'
        },
        { type: 'subheading', text: 'Know when bee handling is needed.' },
        { type: 'text', text: 'Identification and safe access help determine the right way to handle the colony.' },
        { type: 'text', text: 'Contact us to discuss an appropriate plan and the proposed scope for your property.' },
        {
          type: 'cards',
          cards: [
            { title: 'Swarm versus colony', body: ['Temporary clustered bees are different from permanent comb inside a building.'] },
            {
              title: 'Relocation first where feasible',
              body: ['Bees have an important pollination role; it may be possible to collect them alive.']
            },
            { title: 'Building access matters', body: ['Wall and roof colonies can need extraction or trade work.'] },
            { title: 'Careful handling', body: ['Live bees need the right equipment and protective clothing.'] }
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
              question: 'How much does bee management cost in Melbourne?',
              answer: ['Prices start from $180. Final prices will depend on the type of treatment, level of infestation, and size of the property.']
            },
            {
              question: 'Will a bee swarm leave on its own?',
              answer: ['Some resting honey bee swarms move after scouts find a suitable site, but their timing cannot be guaranteed.']
            },
            { question: 'Should I block the roof gap?', answer: ['No. Do not block active bee access before the colony has been assessed.'] },
            { question: 'Is bee removal the same as wasp control?', answer: ['No. Identification and the appropriate response differ.'] },
            { question: 'Can I spray a swarm?', answer: ['Do not disturb a swarm. Contact us for advice.'] }
          ]
        },
        {
          type: 'panel', title: 'Have a question?', body: ['Speak with our team or request your personalised quote.'],
          actions: [{ label: 'Get a free quote', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }]
        }
      ]
    },
    {
      title: 'Professional bee management across Melbourne',
      blocks: [
        {
          type: 'text',
          text: 'We welcome residential and commercial bee management enquiries throughout metropolitan Melbourne. Appointments are subject to availability.'
        },
        { type: 'suburb-checker' },
        { type: 'areas' }
      ]
    },
    {
      title: 'Other pest control services',
      blocks: [
        { type: 'text', text: 'Explore other treatment guides.' },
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
                { label: 'Restaurants and cafes', href: '/services/commercial-restaurant-pest-control' },
                { label: 'Offices and retail', href: '/services/commercial-office-retail-pest-control' },
                { label: 'Property managers and strata', href: '/services/commercial-property-manager-pest-control' },
                { label: 'Childcare centres', href: '/services/commercial-childcare-pest-control' },
                { label: 'Hotels and accommodation', href: '/services/commercial-hotel-pest-control' },
                { label: 'Warehouses and logistics', href: '/services/commercial-warehouse-pest-control' },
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
    title: 'Discuss your bee management enquiry',
    text: ['Tell us whether bees are clustered outdoors or entering a wall, roof or other opening. We will discuss the next step.'],
    small: ['Personalised quotes across metropolitan Melbourne.', 'Appointments subject to availability.'],
    asideTitle: 'Tell us about your pest problem',
    aside: [
      'We will discuss your site, explain the next step and confirm the proposed quote before any work.',
      'Use the form on this page or call us directly.'
    ],
    formTitle: 'Request your pest control quote', formText: 'Leave your details and we’ll contact you to discuss your enquiry.',
    formCall: 'Prefer to talk? [Call 0406 161 308](tel:+61406161308)',
    formPrivacy: 'We use your details to respond to your enquiry. Read our [privacy policy](/privacy-policy).',
    service: 'Bee Management'
  },
  related: [{ label: 'Wasp control', href: '/services/wasp-control' }, { label: 'Contact', href: '/content/contact-us' }]
};
