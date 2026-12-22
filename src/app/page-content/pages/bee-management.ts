import { PageContent } from '../page-content.model';

export const page: PageContent = {
  pageNumber: 13, label: 'Bee Management', title: 'Bee Management in Melbourne',
  seoTitle: 'Bee Management Melbourne | A1 Termite & Pest Control',
  metaDescription: 'Bee swarm and hive enquiries in Melbourne. Identification, safe access and beekeeper or specialist options subject to availability.',
  hero: {
    lead: 'Found a bee swarm or established hive?',
    text: 'We can discuss what you are seeing and help establish the appropriate next step. Relocation or specialist work depends on identification, safe access and confirmed service availability.',
    price: { label: 'Specialist service', value: 'Personalised quote', note: 'Pricing depends on the assessment, property and agreed treatment scope.' },
    points: ['Melbourne property enquiries', 'Clear personalised quotes'],
    note: '**Specialist information only.** Direct service availability, qualifications and referrals must be confirmed before booking.',
    call: 'Call now · 0406 161 308'
  },
  sections: [
    {
      title: 'Why choose A1 for bee management?',
      blocks: [
        {
          type: 'cards',
          cards: [
            { title: 'Melbourne-Based Service', body: ['Local enquiries for homes and businesses.'] },
            { title: 'Responsible Bee Assessment', body: ['Assess activity and suitable management options.'] },
            { title: 'Upfront Pricing', body: ['Scope and price agreed before work.'] },
            { title: 'Appropriate Next Steps', body: ['Discuss relocation or referral where appropriate.'] }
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
        { type: 'text', text: '**Honey bees are pollinators. Swarm collection is specialist work.**' },
        {
          type: 'text',
          text: 'Honey bee swarms often cluster temporarily in a tree or on a fence while scout bees look for a new nesting site. In Victoria this commonly occurs in spring. A settled colony inside a roof or wall cavity is a different, more complex removal problem.'
        },
        {
          type: 'text',
          text: 'The safest first response is to keep people and pets away, avoid disturbing the insects and contact a qualified beekeeper or suitable specialist. A1 does not claim to provide live-bee relocation without verified specialist arrangements.'
        },
        {
          type: 'text',
          text: '**Specialist enquiry:** Please confirm availability and appropriate qualifications before booking. This page does not promise direct specialist work.'
        }
      ]
    },
    {
      title: 'When Bee Activity Needs Attention',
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
        { type: 'actions', links: [{ label: 'Get a Free Quote', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }] }
      ]
    },
    {
      id: 'methods', title: 'Bee Assessment and Management Options',
      blocks: [
        {
          type: 'cards',
          cards: [
            { title: 'Swarm identification', body: ['Distinguish a temporary cluster from established hive activity or another insect.'] },
            {
              title: 'Beekeeper referral',
              body: ['Where relocation is feasible, discuss an appropriately equipped beekeeper; availability must be confirmed.']
            },
            {
              title: 'Established hive assessment',
              body: ['A suitable specialist should assess access, comb removal and any building work before quoting.']
            },
            {
              title: 'Prevention after clearance',
              body: ['Repair entry gaps only once a specialist confirms the cavity is clear and the work can be carried out safely.']
            }
          ]
        }
      ]
    },
    {
      id: 'process', title: 'Bee Management – What Happens Next',
      blocks: [
        { type: 'text', text: 'This page offers information and referral guidance; beekeeper availability must be confirmed.' },
        {
          type: 'cards',
          cards: [
            {
              title: 'Observe from a safe distance',
              body: ['Photograph the activity without approaching a swarm or opening a cavity.'],
              more: {
                label: 'What this involves',
                text: ['Tell a specialist whether insects are clustered outside or consistently entering the same structural opening.']
              }
            },
            {
              title: 'Keep people away', body: ['Restrict access for children, pets and anyone at high risk from stings.'],
              more: { label: 'What this involves', text: ['Never hose, smoke, spray, strike or block the entrance of an active colony.'] }
            },
            {
              title: 'Seek a suitable beekeeper or authorised specialist',
              body: ['Live swarm collection may be possible when access and conditions allow.'],
              more: {
                label: 'What this involves',
                text: ['Established colonies in walls can require building access and a more involved removal plan. Fees and specialist availability vary.']
              }
            },
            {
              title: 'Confirm the site is clear before repairs',
              body: ['Any access-point repair should follow professional confirmation that an occupied colony has been appropriately managed.'],
              more: {
                label: 'What this involves',
                text: ['Sealing active bees inside can force them into occupied rooms or cause animal welfare problems.']
              }
            }
          ],
          numbered: true
        }
      ]
    },
    {
      id: 'pricing', title: 'Bee Management Pricing Melbourne',
      blocks: [
        {
          type: 'panel', title: 'Personalised service quote',
          body: [
            'Describe where the bees are gathering or entering the building. We can discuss the appropriate specialist or beekeeper referral and confirm availability.',
            ['Swarm or established hive', 'Height and access to the colony', 'Specialist or beekeeper availability', 'Any building work required'],
            'Pricing depends on whether the bees are a temporary swarm or established hive, access and specialist availability.',
            '**What will the quote include?** We explain the proposed work, total amount payable, whether GST applies and any preparation requirements.',
            '**What about follow-up?** Any recommended follow-up and its cost will be explained in your proposed quote.',
            '**Specialist requirements** Specialist availability and any building work are confirmed separately before booking.',
            '*A personalised quote is provided before booking. Specialist availability, authorisation where required, and final pricing are confirmed before booking.'
          ],
          actions: [{ label: 'Get a Free Quote', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }]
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
          text: 'We can discuss location and access conditions and help identify appropriate beekeeper or specialist options. Relocation and specialist availability must be confirmed.'
        },
        { type: 'actions', links: [{ label: 'Discuss your premises', href: '#quote' }, { label: 'Call 0406 161 308', href: 'tel:+61406161308' }] },
        {
          type: 'cards',
          cards: [
            {
              title: 'Restaurants, cafes and outdoor venues',
              body: ['Keep customers away from active swarms or hive entrances and arrange specialist advice.']
            },
            {
              title: 'Offices, retail stores and warehouses',
              body: ['Report bees gathering around rooflines, loading areas or wall openings without disturbing the colony.']
            },
            { title: 'Schools and childcare centres', body: ['Keep children away from affected areas while appropriate assistance is arranged.'] },
            {
              title: 'Managed properties and prevention',
              body: ['After specialist clearance, discuss inspection of access gaps and practical prevention measures.']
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
      id: 'preparation', title: 'Before contacting a bee specialist.',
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
                  'Follow the agreed specialist advice for access and any temporary exclusion zone.',
                  'Do not seal an active entrance until removal is confirmed.',
                  'Address structural openings only after the colony has been managed.',
                  'Contact emergency services if someone develops symptoms of anaphylaxis.'
                ]
              ]
            }
          ]
        },
        {
          type: 'panel', title: 'Reduce unwanted hive access after specialist advice.',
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
        { type: 'text', text: 'The difference determines urgency, access and the right type of specialist.' },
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
            { title: 'Visible comb', body: ['A built hive may require experienced beekeeper and structural access work.'] },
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
          text: 'Disturbing or blocking a colony can expose people to stings. A beekeeper or suitable specialist should assess the colony before removal or exclusion.'
        },
        { type: 'subheading', text: 'Know when a beekeeper is needed.' },
        { type: 'text', text: 'Identification and safe access help determine whether a beekeeper or another specialist is needed.' },
        { type: 'text', text: 'Contact us to discuss an appropriate plan and the proposed scope for your property.' },
        {
          type: 'cards',
          cards: [
            { title: 'Swarm versus colony', body: ['Temporary clustered bees are different from permanent comb inside a building.'] },
            {
              title: 'Relocation first where feasible',
              body: ['Bees have an important pollination role; specialists may be able to collect them alive.']
            },
            { title: 'Building access matters', body: ['Wall and roof colonies can need specialist extraction or trade work.'] },
            { title: 'No misleading service claim', body: ['Any live-bee handling requires a confirmed qualified specialist.'] }
          ]
        }
      ]
    },
    {
      id: 'faqs', title: 'Frequently asked questions',
      blocks: [
        { type: 'text', text: 'Useful information before arranging a service.' },
        { type: 'text', text: 'Reference: [official or specialist guidance](https://www.beekeepers.org.au/swarms/).' },
        {
          type: 'faqs',
          items: [
            {
              question: 'How much does bee management cost in Melbourne?',
              answer: ['A personalised quote is provided before booking. Specialist availability, authorisation where required, and final pricing are confirmed before booking. Pricing depends on whether the bees are a temporary swarm or established hive, access and specialist availability. We confirm the scope and price before booking.']
            },
            {
              question: 'Will a bee swarm leave on its own?',
              answer: ['Some resting honey bee swarms move after scouts find a suitable site, but their timing cannot be guaranteed.']
            },
            {
              question: 'Can bees be relocated instead of killed?',
              answer: ['Live collection may be possible through an experienced beekeeper, depending on species and access.']
            },
            { question: 'Should I block the roof gap?', answer: ['No. Do not block active bee access before specialist assessment.'] },
            { question: 'Is bee removal the same as wasp control?', answer: ['No. Identification and the appropriate specialist response differ.'] },
            {
              question: 'Can A1 relocate a bee colony?',
              answer: ['Specialist availability and arrangements must be confirmed; the page does not promise direct live-bee relocation.']
            },
            { question: 'Can I spray a swarm?', answer: ['Do not disturb a swarm. Seek beekeeper or appropriate professional advice.'] }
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
          text: 'We welcome residential and commercial bee management enquiries throughout metropolitan Melbourne. Specialist services and appointment availability are subject to confirmation. Choose your suburb to explore local pest control services.'
        },
        { type: 'areas' },
        { type: 'suburb-checker' }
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
    title: 'Discuss Your Bee Management Enquiry',
    text: ['Tell us whether bees are clustered outdoors or entering a wall, roof or other opening. We will discuss the next step; direct specialist work is subject to confirmation.'],
    small: ['Personalised quotes · Metropolitan Melbourne', 'Appointments and service scope subject to confirmation.'],
    asideTitle: 'Tell us about your pest problem.',
    aside: [
      'We will discuss your site, explain the next step and confirm the proposed quote before any work.',
      'Use the form on this page or call us directly.'
    ],
    formTitle: 'Request your pest control quote.', formText: 'Leave your details and we’ll contact you to discuss your enquiry.',
    formCall: 'Prefer to talk? [Call 0406 161 308](tel:+61406161308)',
    formPrivacy: 'We use your details to respond to your enquiry. Read our [privacy information](/content/privacy-policy).',
    service: 'Bee Management'
  },
  related: [{ label: 'Wasp control', href: '/services/wasp-control' }, { label: 'Contact', href: '/contact' }]
};
