import { isHidden } from '../hidden-services';
import { serviceCount } from '../page-content/service-categories';
import { areaList } from './area-list';

/** What a suburb is mostly made of. It decides the shared risks, first services and last question on its page. */
type Setting = 'apartments' | 'gardens' | 'estates' | 'industrial' | 'werribee';

export interface LocationCard { title: string; text: string; }
export interface LocationFaq { question: string; answer: string; }

interface SuburbCopy {
  setting: Setting;
  /** Completes "Whether you manage … in Tarneit". */
  properties?: string;
  /** Wording that replaces the standard text on this suburb's page. */
  intro?: string[];
  riskIntro?: string;
  nearbyIntro?: string;
  areasIntro?: string;
  faqs?: LocationFaq[];
  /** The risk card written for this suburb. */
  risk: LocationCard;
  guide?: { title: string; text: string; visit: string };
  question: LocationFaq;
  nearby: string[];
}

export interface ServiceArea extends SuburbCopy {
  slug: string;
  name: string;
  region: string;
  postcode: string;
  /** Place on the suburb map. */
  x: number;
  y: number;
}

export const settings: Record<Setting, { risks: LocationCard[]; services: string[]; question: LocationFaq }> = {
  apartments: {
    risks: [
      {
        title: 'Cockroaches in kitchens and shared buildings',
        text: 'Inspect accessible appliance gaps, plumbing openings and waste areas. Repeated activity may require coordination across units.'
      },
      {
        title: 'Rodents near waste and delivery areas',
        text: 'Report evidence near communal bins, service openings and storage rooms to building management.'
      },
      {
        title: 'Ants near balconies and kitchens',
        text: 'Clean food spills, check door seals and trace visible activity without disturbing treatment areas.'
      },
      {
        title: 'Bed bugs in bedrooms and accommodation',
        text: 'Report suspected activity around beds and furniture; avoid moving affected items between rooms before receiving advice.'
      },
      {
        title: 'Building access and termite concerns',
        text: 'Discuss shared-area access with management; arrange an appropriate timber pest inspection if there are signs of activity or damage.'
      }
    ],
    services: ['cockroach-control', 'rodent-control', 'bed-bug-control', 'ant-control', 'spider-control'],
    question: {
      question: 'What if pest activity comes from another apartment or a shared area?',
      answer: 'Notify your property manager or owners corporation if common areas may be involved. Treatment of one unit alone may not resolve activity linked to other parts of the building.'
    }
  },
  gardens: {
    risks: [
      {
        title: 'Ants and spiders in outdoor spaces',
        text: 'Check garden borders, door tracks, outdoor furniture and sheds. Clear excess debris near the building.'
      },
      {
        title: 'Termites and moisture',
        text: 'Look for drainage issues and damp timber; avoid disturbing suspected termite activity and arrange inspection.'
      },
      {
        title: 'Rodents in roof spaces and garages',
        text: 'Look for droppings, gnawing and entry gaps; store food and pet supplies in sealed containers.'
      },
      { title: 'Cockroaches in kitchens', text: 'Check cupboards, appliance gaps and moisture sources. Clean spills and keep food sealed.' },
      { title: 'Fleas and fabrics', text: 'If pets or carpets are involved, discuss preparation and treatment requirements before booking.' }
    ],
    services: ['ant-control', 'spider-control', 'termite-inspections', 'rodent-control', 'cockroach-control'],
    question: {
      question: 'Can you inspect around gardens, sheds and outdoor areas?',
      answer: 'Tell us about the affected outdoor spaces and any access restrictions. We can discuss an appropriate assessment and practical measures to reduce pest shelter.'
    }
  },
  estates: {
    risks: [
      {
        title: 'Ants and spiders around new gardens',
        text: 'Check garden borders, outdoor paving and door tracks; reduce shelter against exterior walls.'
      },
      {
        title: 'Termite inspection and prevention',
        text: 'Retain termite management records, keep inspection zones accessible and avoid disturbing suspected activity.'
      },
      {
        title: 'Rodent access through garages',
        text: 'Check seals and utility penetrations and store pet food securely; report droppings or gnaw marks.'
      },
      {
        title: 'Cockroaches in kitchens and wet areas',
        text: 'Check leaks, cabinets and appliance spaces. Keep food sealed and remove waste promptly.'
      },
      {
        title: 'Fleas and outdoor areas',
        text: 'Discuss pet activity, carpets and outdoor shelter when arranging flea assessment; follow treatment-specific preparation advice.'
      }
    ],
    services: ['termite-inspections', 'ant-control', 'spider-control', 'rodent-control', 'cockroach-control'],
    question: {
      question: 'Do I need to consider termite management in a recently built home?',
      answer: 'Keep your termite management documentation and check the system\'s maintenance requirements. Avoid covering inspection zones with landscaping and seek advice about suitable inspections.'
    }
  },
  industrial: {
    risks: [
      {
        title: 'Rodents around loading and storage areas',
        text: 'Look for gnaw marks, droppings and gaps at delivery doors. Keep stock arranged to allow inspection.'
      },
      {
        title: 'Cockroaches and staff facilities',
        text: 'Check kitchenettes, drains and concealed appliance spaces. Manage waste and clean spills promptly.'
      },
      {
        title: 'Ants and spiders at building entrances',
        text: 'Inspect door tracks, external walls and sheltered storage. Seal appropriate gaps and reduce clutter.'
      },
      {
        title: 'Timber and moisture risks',
        text: 'Check leaks and damp timber where accessible; do not disturb suspected termite activity before inspection.'
      },
      {
        title: 'Rental and workplace preparation',
        text: 'Tell us about operating hours, sensitive equipment, food handling and access requirements before booking.'
      }
    ],
    services: ['rodent-control', 'cockroach-control', 'ant-control', 'spider-control', 'termite-inspections'],
    question: {
      question: 'Can pest management be scheduled around warehouse or business operations?',
      answer: 'Discuss delivery times, stock access and operating restrictions with us. Monitoring locations and treatment timing can be planned around the site\'s requirements.'
    }
  },
  werribee: {
    risks: [
      {
        title: 'Rodents in garages and roof spaces',
        text: 'Mice and rats may enter near doors, pipes and rooflines. Store food securely and look for droppings or gnaw marks.'
      },
      {
        title: 'Termites and damp timber',
        text: 'Leaking pipes, poor drainage and timber touching soil can create favourable conditions. Avoid disturbing suspected termite activity and arrange an inspection.'
      },
      {
        title: 'Cockroaches in kitchens and businesses',
        text: 'Food preparation areas, appliances, waste rooms and shared storage can attract pests. Cleaning, sealed food containers and monitoring help reduce risk.'
      },
      {
        title: 'Fleas and rental properties',
        text: 'Pets, bedding and carpets may be relevant to flea activity. Discuss any end-of-lease requirements with your property manager.'
      },
      {
        title: 'Seasonal outdoor pests',
        text: 'Warmer weather can bring increased outdoor insect activity. Check sheltered areas and seek advice before disturbing suspected wasp nests.'
      }
    ],
    services: ['ant-control', 'cockroach-control', 'rodent-control', 'spider-control', 'termite-inspections'],
    question: {
      question: 'How often should I arrange pest control?',
      answer: 'The suitable frequency depends on previous activity, the building, pest risk and treatment. Food businesses and other higher-risk premises may require regular monitoring. Contact us to discuss a suitable plan.'
    }
  }
};

/** Every service with its description on the suburb pages. "local" titles name the suburb. */
const allLocalServices: { slug: string; title: string; text: string; local?: boolean }[] = [
  { slug: 'general-pest-control', title: 'General pest control', text: 'Discuss common pest activity and a treatment scope suited to your property.' },
  { slug: 'ant-control', title: 'Ant control', text: 'Targeted treatments for ants entering kitchens, bathrooms, gardens and outdoor entertaining areas.', local: true },
  { slug: 'bed-bug-control', title: 'Bed bug treatment', text: 'Assessment and targeted treatment for bed bug activity in bedrooms and affected furniture.', local: true },
  { slug: 'bee-management', title: 'Bee management', text: 'Discuss suspected bee activity and suitable removal or relocation options.' },
  { slug: 'carpet-beetle-control', title: 'Carpet beetle control', text: 'Identify activity affecting carpets, natural fibres, clothing and stored fabrics.', local: true },
  { slug: 'carpet-moth-control', title: 'Carpet moth control', text: 'Assess textile moth activity around rugs, carpets, wardrobes and stored clothing.', local: true },
  {
    slug: 'cockroach-control', title: 'Cockroach control',
    text: 'Inspection and treatment of cockroach activity in kitchens, appliances and concealed hiding places.',
    local: true
  },
  {
    slug: 'end-of-lease-pest-control', title: 'End of lease pest control',
    text: 'Discuss rental agreement requirements and arrange an appropriate pest treatment before moving out.',
    local: true
  },
  {
    slug: 'flea-control', title: 'Flea and tick control',
    text: 'Treatment options for affected indoor and outdoor areas, with preparation and aftercare advice.',
    local: true
  },
  { slug: 'mealybug-control', title: 'Mealybug control', text: 'Identify affected plants and appropriate management options.' },
  { slug: 'millipede-control', title: 'Millipede control', text: 'Assess moisture, shelter and building entry points.' },
  { slug: 'possum-management', title: 'Possum management', text: 'Arrange assessment of suspected possum activity and lawful management options.' },
  { slug: 'pre-purchase-inspection', title: 'Pre-purchase timber pest inspection', text: 'Arrange an assessment of accessible areas before buying a property.' },
  { slug: 'rodent-control', title: 'Rat and mouse control', text: 'Rodent management, including inspection of potential entry points and nesting areas.', local: true },
  {
    slug: 'silverfish-control', title: 'Silverfish control',
    text: 'Manage silverfish activity in bathrooms, cupboards, storage areas and other sheltered spaces.',
    local: true
  },
  { slug: 'spider-control', title: 'Spider control', text: 'Manage spider activity around homes, garages, sheds and outdoor areas.', local: true },
  {
    slug: 'termite-inspections', title: 'Termite inspections',
    text: 'Inspect accessible areas for signs of termite activity and conditions that may increase risk.',
    local: true
  },
  { slug: 'termite-prevention', title: 'Termite prevention', text: 'Explore preventative termite management solutions suited to the property and construction.', local: true },
  { slug: 'termite-treatment', title: 'Termite treatment', text: 'Treatment recommendations based on the termite activity, building and inspection findings.', local: true },
  { slug: 'wasp-control', title: 'Wasp removal', text: 'Arrange an assessment of suspected wasp activity and discuss suitable removal options.', local: true }
];

export const localServices = allLocalServices.filter(service => !isHidden(service.slug));

const copy: Record<string, SuburbCopy> = {
  werribee: {
    setting: 'werribee',
    intro: [
      'From established homes near Werribee River to newer housing in Riverwalk and shops and restaurants around Watton Street, pest risks vary with the building, gardens, moisture and property use. A1 Termite & Pest Control provides targeted residential and commercial pest management in Werribee and nearby Wyndham suburbs.',
      'We assess signs of pest activity, accessible entry points and conditions that may encourage pests. Whether you are seeing ants in the kitchen, hearing rodents in the roof or concerned about termite damage, contact us to discuss an appropriate treatment.'
    ],
    riskIntro: 'These are potential pest risks to look out for in local homes and businesses, rather than measured suburb infestation rates.',
    nearbyIntro: 'We also provide pest control in these nearby Wyndham suburbs:',
    areasIntro: 'From Werribee to Melbourne\'s northern, eastern and south-eastern suburbs, explore our local pest control service areas.',
    faqs: [
      {
        question: 'What is included in the $180 starting price?',
        answer: 'Services start from $180, except termite and commercial work, which are by free quote. Note: Final prices will depend on the type of treatment, level of infestation, and size of the property.'
      },
      {
        question: 'Do you offer termite inspections in Werribee?',
        answer: 'Contact us to arrange an assessment of accessible areas. Avoid disturbing suspected termite activity. See our [termite inspection service](/services/termite-inspections).'
      },
      {
        question: 'How should I prepare for pest control?',
        answer: 'Preparation depends on the pest and treatment. We explain relevant access, food storage and cleaning requirements before the visit. Read our [preparation guide](/content/prepare-for-pest-control).'
      },
      {
        question: 'What if I have children or pets at home?',
        answer: 'Tell us about children, pets, aquariums and other concerns before booking. Precautions and re-entry times depend on the product and treatment method; follow the instructions provided for your treatment.'
      }
    ],
    risk: {
      title: 'Ants and spiders around gardens',
      text: 'Established gardens and outdoor entertaining areas can offer shelter. Keep vegetation away from walls, seal gaps where practical and check door tracks.'
    },
    guide: {
      title: 'Werribee family homes and commercial premises',
      text: 'Check established gardens, sheds, garage access and kitchen or waste areas. Inspect accessible timber and drainage where moisture may increase risk.',
      visit: 'Property managers and businesses can arrange access and agree treatment scope for each site.'
    },
    question: {
      question: 'Do you provide end-of-lease pest control?',
      answer: 'Yes. Contact us with your rental property requirements to arrange an appropriate treatment.'
    },
    nearby: ['hoppers-crossing', 'point-cook', 'tarneit', 'truganina']
  },
  tarneit: {
    setting: 'estates', properties: 'newer family homes, rental houses and growing residential estates',
    risk: {
      title: 'Landscaping and garage entry',
      text: 'Check newly installed garden beds, irrigation and garage door seals; avoid covering termite inspection zones and retain building treatment records.'
    },
    guide: {
      title: 'Tarneit residential developments and rental homes',
      text: 'Inspect garage doors, utility gaps, garden edging and recently landscaped areas. Keep termite system inspection zones accessible where applicable.',
      visit: 'Coordinate rental preparation and aftercare with occupants and property managers.'
    },
    question: {
      question: 'Can you treat pests around a newly landscaped yard?',
      answer: 'Describe the affected areas and any irrigation or access concerns so treatment can be planned appropriately.'
    },
    nearby: ['hoppers-crossing', 'point-cook', 'truganina', 'werribee']
  },
  truganina: {
    setting: 'industrial', properties: 'logistics warehouses, industrial estates and newer housing',
    risk: {
      title: 'Loading bays and stock handling',
      text: 'Inspect delivery entrances, pallet storage and waste areas; maintain records of repeated rodent activity and coordinate access around warehouse operations.'
    },
    guide: {
      title: 'Truganina logistics facilities and homes',
      text: 'Inspect loading docks, incoming stock, external perimeter gaps and storage. For homes, check garage access and landscaped areas.',
      visit: 'Distribution centres can coordinate monitoring with freight and stock handling schedules.'
    },
    question: {
      question: 'Can multi-site commercial treatment be quoted?',
      answer: 'Provide each address, site use and pest concerns so a suitable scope can be discussed.'
    },
    nearby: ['hoppers-crossing', 'point-cook', 'tarneit', 'werribee']
  },
  'point-cook': {
    setting: 'estates', properties: 'family homes, townhouses and local retail properties',
    risk: {
      title: 'Garage access and outdoor living areas',
      text: 'Inspect door seals, paved courtyards and garden irrigation; keep building edges accessible and check storage spaces for rodent evidence.'
    },
    guide: {
      title: 'Point Cook homes and landscaped estates',
      text: 'Check garden edging, irrigation, outdoor entertaining areas and garage door seals. Keep inspection zones clear of stored timber and dense vegetation.',
      visit: 'For rental homes, coordinate preparation and re-entry advice with occupants.'
    },
    question: {
      question: 'Can treatment focus on ants entering from outside?',
      answer: 'Describe the trails and entry points so the species and likely source can be assessed.'
    },
    nearby: ['hoppers-crossing', 'tarneit', 'truganina', 'werribee']
  },
  'hoppers-crossing': {
    setting: 'gardens', properties: 'established family homes, rental properties and commercial premises',
    risk: {
      title: 'Garages, sheds and rental access',
      text: 'Check garage seals, stored goods and garden edges; tenants and property managers should agree access and any lease-related treatment requirements.'
    },
    guide: {
      title: 'Hoppers Crossing houses and rental properties',
      text: 'Inspect garage doors, sheds, roof access where safe and garden edges. Keep stored goods off floors where practical to assist inspection.',
      visit: 'Rental treatments should be coordinated with the property manager and lease requirements.'
    },
    question: {
      question: 'Can I include outdoor entertaining areas?',
      answer: 'Mention patios, garages and garden areas when requesting a quote so the scope is clear.'
    },
    nearby: ['point-cook', 'tarneit', 'truganina', 'werribee']
  },
  sunshine: {
    setting: 'industrial', properties: 'established homes, retail businesses and industrial premises',
    risk: {
      title: 'Storage rooms and older access points',
      text: 'Check warehouse doors, stored goods, sheds and utility penetrations; map activity and agree monitoring responsibilities for commercial sites.'
    },
    guide: {
      title: 'Sunshine homes and industrial premises',
      text: 'Inspect loading areas, older building gaps, garage storage and waste facilities. Record signs of rodents or insects across affected spaces.',
      visit: 'For industrial properties, agree monitoring points and access times.'
    },
    question: {
      question: 'Can commercial and residential enquiries be quoted separately?',
      answer: 'Yes, provide each site and its pest concerns so the scope can be assessed individually.'
    },
    nearby: ['hoppers-crossing', 'tarneit', 'truganina', 'werribee']
  },
  melton: {
    setting: 'estates', properties: 'family houses, expanding housing estates and local businesses',
    risk: {
      title: 'Building edges and drainage',
      text: 'Check garage seals, utility entry points and landscaping against walls; preserve any existing termite barrier records and keep inspection zones accessible.'
    },
    guide: {
      title: 'Melton homes and expanding residential estates',
      text: 'Check gaps around utilities, garage seals, garden construction and drainage. Preserve records of any termite barrier or management system.',
      visit: 'For homes under landscaping or renovation, advise the technician about recent works.'
    },
    question: { question: 'Can you assess pests in detached structures?', answer: 'Tell us which structures need attention and whether there is safe access.' },
    nearby: ['hoppers-crossing', 'tarneit', 'truganina', 'werribee']
  },
  craigieburn: {
    setting: 'estates', properties: 'newer residential estates, established homes and shopping premises',
    risk: {
      title: 'Garage seals and new landscaping',
      text: 'Check utility penetrations, expansion joints and recently landscaped drainage; keep termite management records and avoid disturbing existing systems.'
    },
    guide: {
      title: 'Craigieburn homes and new developments',
      text: 'Inspect expansion joints, garage door seals, garden edging and utility entry points. Recently landscaped areas may alter drainage and pest shelter.',
      visit: 'For new homes, retain any termite management documentation and avoid disturbing existing systems.'
    },
    question: {
      question: 'Should I mention irrigation near the house?',
      answer: 'Yes, describe damp areas and any nearby pest activity so they can be considered during inspection.'
    },
    nearby: ['epping', 'reservoir', 'south-morang', 'thomastown']
  },
  epping: {
    setting: 'industrial', properties: 'industrial storage sites, family homes and residential estates',
    risk: {
      title: 'Pallet storage and garage access',
      text: 'Check loading bays, outdoor bins and garage gaps; agree commercial monitoring locations and keep access clear for inspection.'
    },
    guide: {
      title: 'Epping warehouses and residential estates',
      text: 'Check loading bays, pallet storage, garage gaps and outdoor bins. New and established homes may have different access and landscaping conditions.',
      visit: 'Industrial operators can agree monitoring locations and reporting requirements.'
    },
    question: { question: 'Can a pest visit include a storage area?', answer: 'Tell us the layout and access requirements; we will confirm what is included.' },
    nearby: ['craigieburn', 'reservoir', 'south-morang', 'thomastown']
  },
  reservoir: {
    setting: 'gardens', properties: 'established houses, townhouses, gardens and rental properties',
    risk: {
      title: 'Sheds and older building edges',
      text: 'Inspect stored materials, door gaps, garden beds and accessible subfloor vents; record the location of droppings or insect trails.'
    },
    guide: {
      title: 'Reservoir established homes and rentals',
      text: 'Check sheds, accessible subfloors, garden beds and kitchen service gaps. Inspect areas of recurring moisture and note the timing of sightings.',
      visit: 'Property managers can arrange access and receive treatment scope information.'
    },
    question: {
      question: 'Do you inspect potential rodent entry points?',
      answer: 'Accessible entry points can be assessed as part of the agreed scope; repairs may be separate.'
    },
    nearby: ['brunswick', 'bundoora', 'preston', 'thomastown']
  },
  bundoora: {
    setting: 'gardens', properties: 'family homes, education premises and neighbourhood shops',
    risk: {
      title: 'Outdoor paths and education premises',
      text: 'Check garage storage, playground boundaries and food preparation areas; arrange access around site safety procedures and occupancy.'
    },
    guide: {
      title: 'Bundoora homes and education premises',
      text: 'Inspect garage storage, outdoor paths, playground boundaries and food preparation areas. Record where pests appear before arranging treatment.',
      visit: 'For educational settings, schedule work around occupancy and site procedures.'
    },
    question: {
      question: 'What if I hear scratching in my roof?',
      answer: 'Describe the timing and location of the noise; identification and safe access are important before control.'
    },
    nearby: ['preston', 'reservoir', 'south-morang', 'thomastown']
  },
  preston: {
    setting: 'apartments', properties: 'established homes, rental properties and retail and hospitality premises',
    risk: {
      title: 'Older floor spaces and commercial kitchens',
      text: 'Check accessible subfloors, door gaps and bin areas; discuss recurring activity across shared walls or food preparation spaces.'
    },
    guide: {
      title: 'Preston homes, shops and food premises',
      text: 'Inspect rear laneways, food storage, older building gaps and yard shelter. Shared waste storage can require cooperation between occupiers.',
      visit: 'Food operators can document activity and corrective actions for their own records.'
    },
    question: {
      question: 'What if cockroaches keep appearing in the kitchen?',
      answer: 'Describe where and when they appear, and avoid applying competing products before discussing treatment.'
    },
    nearby: ['brunswick', 'bundoora', 'reservoir', 'thomastown']
  },
  thomastown: {
    setting: 'industrial', properties: 'industrial workshops, warehouses and established residential properties',
    risk: {
      title: 'Workshops and delivery entrances',
      text: 'Inspect roller door gaps, pallet stacks, bins and service penetrations; keep access clear around walls to support pest monitoring.'
    },
    guide: {
      title: 'Thomastown workshops and warehouses',
      text: 'Check roller doors, pallets, staff kitchens and external waste areas. Record activity and potential entry points to guide ongoing monitoring.',
      visit: 'Commercial work can be planned around dispatch, staff access and operational requirements.'
    },
    question: {
      question: 'Can ongoing monitoring be discussed for a warehouse?',
      answer: 'Provide the premises layout, pest history and any reporting needs for a tailored plan.'
    },
    nearby: ['bundoora', 'epping', 'preston', 'reservoir']
  },
  'south-morang': {
    setting: 'estates', properties: 'family homes, newer housing developments and retail premises',
    risk: {
      title: 'Outdoor storage and landscaped edges',
      text: 'Check garage seals, fencing and garden irrigation; preserve inspection access around slab edges and existing termite management systems.'
    },
    guide: {
      title: 'South Morang homes and outdoor spaces',
      text: 'Check garden borders, outdoor play areas, sheds and utility penetrations. Keep records of repeated sightings to guide inspection.',
      visit: 'For households with children or pets, discuss access and re-entry requirements before treatment.'
    },
    question: {
      question: 'Can I combine several pest concerns in one enquiry?',
      answer: 'Yes, describe each pest and affected area so the appropriate scope and pricing can be confirmed.'
    },
    nearby: ['bundoora', 'craigieburn', 'epping', 'thomastown']
  },
  'box-hill': {
    setting: 'apartments', properties: 'apartments, established houses and busy dining premises',
    risk: {
      title: 'Shared building services and kitchens',
      text: 'Check plumbing penetrations, common bin rooms and concealed appliance spaces; coordinate common-area inspections with building management.'
    },
    guide: {
      title: 'Box Hill apartments and dining premises',
      text: 'For apartments, check shared service penetrations and coordinate common-area activity with the owners corporation. Food businesses should inspect waste storage and appliance voids.',
      visit: 'Coordinate treatment timing with residents and trading hours.'
    },
    question: {
      question: 'Can you treat an apartment with shared common areas?',
      answer: 'Tell us whether the activity is inside your unit or in common areas so access and responsibility can be clarified.'
    },
    nearby: ['blackburn', 'doncaster', 'glen-waverley', 'ringwood']
  },
  doncaster: {
    setting: 'apartments', properties: 'houses with landscaped gardens, apartment developments and retail premises',
    risk: {
      title: 'Retaining walls and shared services',
      text: 'Check drainage, balconies and shared utility openings; investigate whether recurring indoor activity may involve common building areas.'
    },
    guide: {
      title: 'Doncaster houses and apartment developments',
      text: 'Inspect garden retaining walls, drainage, balconies and shared service openings. For apartments, check whether the issue extends beyond the individual unit.',
      visit: 'Owners corporations can coordinate inspections of shared areas.'
    },
    question: {
      question: 'What if the affected area is difficult to access?',
      answer: 'Tell us about height, roof access or retaining walls so safe inspection arrangements can be discussed.'
    },
    nearby: ['blackburn', 'box-hill', 'glen-waverley', 'ringwood']
  },
  ringwood: {
    setting: 'gardens', properties: 'established homes, landscaped gardens and shopping and office premises',
    risk: {
      title: 'Shaded gardens and building openings',
      text: 'Check leaf litter, drainage, garages and accessible roof spaces; keep outdoor storage clear of the building where practical.'
    },
    guide: {
      title: 'Ringwood homes and commercial centres',
      text: 'Inspect garden shelter, garages, shared loading areas and food waste storage. Check moisture and accessible timber around established properties.',
      visit: 'Retail operators can coordinate discreet service visits and record pest activity.'
    },
    question: {
      question: 'Can termite risk factors be discussed during a pest visit?',
      answer: 'Mention suspected activity and ask about a dedicated timber pest inspection if appropriate.'
    },
    nearby: ['bayswater', 'blackburn', 'box-hill', 'doncaster']
  },
  blackburn: {
    setting: 'gardens', properties: 'established houses, leafy gardens and local shops',
    risk: {
      title: 'Shaded gardens and drainage',
      text: 'Clear leaf litter near doors and check downpipes and retaining timbers for moisture; avoid storing firewood directly against the house.'
    },
    guide: {
      title: 'Blackburn gardens and established homes',
      text: 'Inspect leaf litter, retaining timbers, downpipes and shaded subfloors where accessible. Avoid storing timber directly against the building.',
      visit: 'For properties with mature landscaping, include outdoor access and moisture in the inspection scope.'
    },
    question: {
      question: 'What should I check around a garden before treatment?',
      answer: 'Note where trails, webs or suspected termite evidence appear and leave suspected termite activity undisturbed.'
    },
    nearby: ['box-hill', 'doncaster', 'glen-waverley', 'ringwood']
  },
  'glen-waverley': {
    setting: 'gardens', properties: 'family houses, gardens, apartments and retail and dining premises',
    risk: {
      title: 'Kitchens and garden boundaries',
      text: 'Check cabinet gaps, outdoor paving, accessible roof spaces and shared waste areas; record whether activity is confined to a room or widespread.'
    },
    guide: {
      title: 'Glen Waverley family homes and retail premises',
      text: 'Check kitchen cabinets, garden boundaries, accessible roof spaces and shared waste areas. Record whether activity is confined to one room or appears across the property.',
      visit: 'Retail and food premises may require appointments outside customer hours.'
    },
    question: {
      question: 'Can you assess recurring ants around garden paths?',
      answer: 'Describe where trails start and enter the property; treatment depends on the species and source.'
    },
    nearby: ['bayswater', 'blackburn', 'box-hill', 'clayton']
  },
  bayswater: {
    setting: 'industrial', properties: 'workshops, warehouse storage areas and established houses',
    risk: {
      title: 'Roller doors and stock storage',
      text: 'Check gaps under loading doors, pallets and stored materials for rodent evidence; leave inspection access along walls.'
    },
    guide: {
      title: 'Bayswater workshops and storage areas',
      text: 'Check gaps beneath roller doors, stock stored against walls and sheltered areas around bins. For homes near commercial premises, inspect garage doors and utility penetrations as well.',
      visit: 'Workshop and warehouse managers can use a mapped inspection and monitoring schedule.'
    },
    question: {
      question: 'How should I prepare a workshop for pest inspection?',
      answer: 'Keep access to storage edges, doors and affected equipment clear, and describe the activity before booking.'
    },
    nearby: ['blackburn', 'box-hill', 'glen-waverley', 'ringwood']
  },
  dandenong: {
    setting: 'industrial', properties: 'industrial warehouses, food businesses and residential properties',
    risk: {
      title: 'Loading docks and incoming stock',
      text: 'Inspect roller doors, pallet storage and waste handling areas; record repeated rodent sightings and arrange monitoring around stock movements.'
    },
    guide: {
      title: 'Dandenong industrial and commercial properties',
      text: 'Inspect roller doors, loading docks, incoming stock and waste storage. Map recurring rodent or insect activity rather than treating isolated sightings alone.',
      visit: 'Warehouse and food businesses can coordinate monitoring with stock movements.'
    },
    question: {
      question: 'Can I arrange a commercial site assessment?',
      answer: 'Provide the site use, operating hours, pest activity and any reporting requirements for a tailored quote.'
    },
    nearby: ['berwick', 'clayton', 'cranbourne', 'frankston']
  },
  clayton: {
    setting: 'industrial', properties: 'rental houses, apartments, commercial facilities and workplaces',
    risk: {
      title: 'Loading areas and shared facilities',
      text: 'Inspect delivery entrances, storerooms, kitchenettes and utility penetrations; record recurring activity to support targeted monitoring.'
    },
    guide: {
      title: 'Clayton residential and commercial premises',
      text: 'Inspect loading areas, kitchenettes, storage rooms and service penetrations. For rental homes, note pest evidence and access needs before the appointment.',
      visit: 'Commercial facilities benefit from monitoring records and agreed access arrangements.'
    },
    question: {
      question: 'Can treatment be planned around staff access?',
      answer: 'Discuss operating hours, sensitive areas and access restrictions when requesting a quote.'
    },
    nearby: ['blackburn', 'box-hill', 'dandenong', 'glen-waverley']
  },
  cranbourne: {
    setting: 'estates', properties: 'family housing, gardens, sheds and growing residential estates',
    risk: {
      title: 'Garden irrigation and sheds',
      text: 'Check fence lines, irrigation leaks and garden storage; avoid mulch against walls and inspect accessible timber for signs of moisture or damage.'
    },
    guide: {
      title: 'Cranbourne homes and outdoor areas',
      text: 'Check sheds, fencing, garden borders and irrigation for pest shelter and moisture. Inspect accessible timber and avoid piling mulch against walls.',
      visit: 'Arrange specialist termite assessment separately if evidence is suspected.'
    },
    question: {
      question: 'Can you assess pests around sheds?',
      answer: 'Describe the shed, access and affected areas so they can be included in the proposed scope.'
    },
    nearby: ['berwick', 'dandenong', 'frankston', 'pakenham']
  },
  berwick: {
    setting: 'gardens', properties: 'established family homes, landscaped gardens and newer housing',
    risk: {
      title: 'Garden beds, decks and timber',
      text: 'Inspect garden edging, drainage and accessible timber beneath decks; keep mulch from concealing the edge of the building.'
    },
    guide: {
      title: 'Berwick family homes and gardens',
      text: 'Check garden beds against external walls, damp timber and concealed access beneath decks. Established gardens can make it harder to spot ant trails and termite risk conditions.',
      visit: 'Rental owners can coordinate access and aftercare with tenants.'
    },
    question: {
      question: 'Can treatment cover my house and garage?',
      answer: 'Tell us which areas are affected so we can confirm the treatment scope and price.'
    },
    nearby: ['clayton', 'cranbourne', 'dandenong', 'pakenham']
  },
  pakenham: {
    setting: 'estates', properties: 'newer housing estates, established homes and commercial properties',
    risk: {
      title: 'New gardens and external access',
      text: 'Check freshly landscaped areas, garage openings and drainage near foundations; discuss termite system documentation before changing garden levels.'
    },
    guide: {
      title: 'Pakenham homes, sheds and business premises',
      text: 'Inspect outdoor storage, sheltered decks, drainage and loading doors. Check whether pest activity follows seasonal changes or recent landscaping.',
      visit: 'For larger properties, identify affected buildings and access requirements when requesting a quote.'
    },
    question: {
      question: 'What should I do if I see suspected termites outdoors?',
      answer: 'Avoid disturbing suspected activity and arrange an appropriate inspection.'
    },
    nearby: ['berwick', 'cranbourne', 'dandenong', 'frankston']
  },
  frankston: {
    setting: 'gardens', properties: 'established homes, coastal-area properties and local commercial premises',
    risk: {
      title: 'Decks, gardens and sheltered storage',
      text: 'Check shaded garden beds, drainage, decks and storage sheds; note any pest entry near doors and kitchen service openings.'
    },
    guide: {
      title: 'Frankston homes and businesses',
      text: 'Inspect shaded gardens, decks, storage sheds and drainage around the property. Check openings around kitchens and service areas for entry routes.',
      visit: 'For rental or commercial premises, confirm access and treatment restrictions before booking.'
    },
    question: {
      question: 'Do damp areas affect pest management?',
      answer: 'They can influence pest activity; describe moisture and drainage concerns before inspection.'
    },
    nearby: ['berwick', 'clayton', 'cranbourne', 'dandenong']
  },
  'melbourne-cbd': {
    setting: 'apartments', properties: 'high-rise apartments, offices, hotels and food businesses',
    risk: {
      title: 'Service risers and delivery areas',
      text: 'Report activity in common bin rooms, shared service risers and delivery entrances to building management; arrange access with security and relevant tenants.'
    },
    guide: {
      title: 'Melbourne CBD apartments and commercial buildings',
      text: 'Focus on service risers, shared bin rooms, delivery entrances and food preparation areas. Activity in one tenancy may need building-wide coordination.',
      visit: 'Arrange access with building management, security and relevant tenants.'
    },
    question: {
      question: 'Can you work around a building concierge or loading dock?',
      answer: 'Provide access instructions and permitted work hours so arrangements can be confirmed.'
    },
    nearby: ['carlton', 'port-melbourne', 'richmond', 'southbank']
  },
  richmond: {
    setting: 'apartments', properties: 'terrace houses, apartments, restaurants and commercial premises',
    risk: {
      title: 'Shared walls and waste storage',
      text: 'Inspect service penetrations, rear lanes and bin storage; coordinate pest management with other tenants when activity crosses property boundaries.'
    },
    guide: {
      title: 'Richmond hospitality and mixed-use properties',
      text: 'Inspect rear courtyards, bins, kitchen voids and shared building access points. For apartments, establish whether activity is isolated to one unit.',
      visit: 'Plan commercial visits around trading hours and food preparation.'
    },
    question: {
      question: 'Can pest control be arranged outside trading hours?',
      answer: 'Ask about after-hours availability and provide site access and operating details.'
    },
    nearby: ['carlton', 'melbourne-cbd', 'port-melbourne', 'southbank']
  },
  carlton: {
    setting: 'apartments', properties: 'terraces, student accommodation, apartments and restaurants',
    risk: {
      title: 'Rear lanes and shared waste areas',
      text: 'Check communal bins, service gaps behind kitchen equipment and accessible roof spaces; discuss activity affecting multiple tenancies with the building manager.'
    },
    guide: {
      title: 'Carlton terraces, apartments and restaurants',
      text: 'Check rear lanes, shared bins, kitchen service gaps and accessible roof or subfloor areas. Building managers may need to coordinate several tenancies.',
      visit: 'Hospitality operators should plan treatment around food handling and trading hours.'
    },
    question: {
      question: 'Can I organise treatment in a rented unit?',
      answer: 'Confirm access and any landlord or building management requirements before booking.'
    },
    nearby: ['brunswick', 'melbourne-cbd', 'richmond', 'southbank']
  },
  brunswick: {
    setting: 'apartments', properties: 'terrace houses, apartments and hospitality venues',
    risk: {
      title: 'Party walls and rear courtyards',
      text: 'Look for signs near shared wall penetrations, rear doors and accessible floor voids; coordinate recurring activity with neighbouring tenancies where appropriate.'
    },
    guide: {
      title: 'Brunswick terraces and hospitality venues',
      text: 'Inspect party-wall penetrations, older floor voids and rear courtyards. Restaurants should check concealed kitchen spaces and bin areas.',
      visit: 'Shared access and neighbouring tenancies may need coordination.'
    },
    question: {
      question: 'What if pests appear to come from an adjoining property?',
      answer: 'We can assess accessible areas and recommend coordination with the relevant property manager where appropriate.'
    },
    nearby: ['carlton', 'melbourne-cbd', 'preston', 'reservoir']
  },
  southbank: {
    setting: 'apartments', properties: 'high-rise apartments, offices and hospitality premises',
    risk: {
      title: 'Apartment services and common areas',
      text: 'Inspect accessible pipe openings, kitchen appliances and waste storage; coordinate common-area activity with the owners corporation.'
    },
    guide: {
      title: 'Southbank high-rise apartments and accommodation',
      text: 'Check shared bin rooms, service penetrations and room-specific evidence. Suspected bed bug activity requires careful assessment of affected rooms.',
      visit: 'Coordinate access and treatment scope with building or accommodation managers.'
    },
    question: {
      question: 'What information is needed for a high-rise appointment?',
      answer: 'Provide unit access, visitor or parking arrangements and any building rules.'
    },
    nearby: ['carlton', 'melbourne-cbd', 'port-melbourne', 'richmond']
  },
  'port-melbourne': {
    setting: 'apartments', properties: 'apartments, terraces, warehouses and commercial premises',
    risk: {
      title: 'Shared storage and service access',
      text: 'Check loading entrances, communal waste rooms and pipe penetrations; agree access and monitoring responsibilities with property managers.'
    },
    guide: {
      title: 'Port Melbourne warehouses and apartment buildings',
      text: 'Inspect delivery doors, shared waste facilities, ground-level storage and service ducts. Commercial activity may require access outside operating hours.',
      visit: 'Coordinate monitoring and work orders with facility or building management.'
    },
    question: {
      question: 'Can you coordinate a site visit with strata?',
      answer: 'Provide access requirements and clarify which areas are included before arranging treatment.'
    },
    nearby: ['carlton', 'melbourne-cbd', 'richmond', 'southbank']
  },
  'caroline-springs': {
    setting: 'estates',
    intro: [
      'If you are looking for pest control in Caroline Springs, send the address along with the pest concern. We can confirm whether the location is within the current service area.',
      'A photo can help describe what you have seen. We will let you know if an on-site assessment is needed.'
    ],
    risk: { title: 'Preparing a useful enquiry', text: 'Share the property type, affected rooms or outdoor areas, and any access or timing details.' },
    question: {
      question: 'Can I check service availability before booking?',
      answer: 'Yes. Send the suburb and site address so current coverage and appointment availability can be confirmed.'
    },
    nearby: ['melton', 'sunshine', 'tarneit', 'truganina']
  }
};

export const serviceAreas: ServiceArea[] = areaList.map(area => ({ ...area, ...copy[area.slug] }));
