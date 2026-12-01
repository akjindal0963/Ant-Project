export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServicePageData {
  slug: string;
  title: string;
  group: string;
  summary: string;
  intro: string;
  sections: { heading: string; body: string }[];
  faqs: ServiceFaq[];
}

export const servicePages: ServicePageData[] = [
  {
    slug: 'general-pest-control', title: 'General Pest Control in Melbourne', group: 'Pest control',
    summary: 'A practical starting point for common insect activity around your home or workplace.',
    intro: 'If insects keep appearing around the house or you have several pest concerns, a general pest control service may be a sensible starting point. We discuss what you are seeing and inspect relevant areas before recommending a suitable treatment.',
    sections: [
      { heading: 'What can a general service cover?', body: 'Common concerns include ants, spiders, certain cockroaches and other crawling insects. Depending on the agreed service, we may inspect internal rooms, accessible external walls, doorways, window surrounds and sheltered areas.' },
      { heading: 'A clear scope and price', body: 'Selected general treatments start from $180. Property size, access and pest activity affect the quote. Bed bugs, German cockroaches, rodents, fleas and termites can need separate assessment or specialist treatment; we explain any additional work and cost before proceeding.' }
    ],
    faqs: [
      { question: 'Is every surface treated?', answer: 'No. Treatment depends on the pest and may use targeted applications, baiting or prevention advice rather than blanket spraying.' },
      { question: 'Can you address more than one pest?', answer: 'Tell us about each issue when booking. We will explain which concerns can be handled together and which need separate work.' }
    ]
  },
  {
    slug: 'residential-pest-control', title: 'Pest Control for Melbourne Homes', group: 'Property services',
    summary: 'Pest assessments for houses, units, apartments, townhouses and rental properties.',
    intro: 'From ants across a kitchen bench to scratching above the ceiling, the first step is understanding what is happening and whether it affects one room or more. We attend houses, units, apartments and townhouses throughout Melbourne.',
    sections: [
      { heading: 'Work around your household', body: 'Before treatment, tell us about children, pets, aquariums, health concerns or rooms that are difficult to access. We explain preparation and re-entry requirements for the agreed service.' },
      { heading: 'A visit suited to your property', body: 'We inspect reported areas and consider whether treatment, monitoring or further investigation is appropriate. We can also discuss access arrangements with tenants and property managers.' }
    ],
    faqs: [
      { question: 'Do I need to empty every cupboard?', answer: 'Only if the planned service requires it. We explain which areas need preparation before the appointment.' },
      { question: 'Can you attend an apartment?', answer: 'Yes, where access and any owners corporation requirements can be arranged.' }
    ]
  },
  {
    slug: 'commercial-pest-control', title: 'Commercial Pest Management in Melbourne', group: 'Property services',
    summary: 'One-off treatments and scheduled pest management arranged around your site and operating hours.',
    intro: 'Pest activity can disrupt a workplace, affect stock or lead to customer complaints. We provide commercial pest control for individual call-outs and scheduled servicing, planned around the site and the pest risks involved.',
    sections: [
      { heading: 'For different kinds of premises', body: 'We work with food and hospitality businesses, warehouses, offices, education settings and managed properties. Access, occupancy, sensitive areas and reporting requirements are discussed before a quote.' },
      { heading: 'One-off or scheduled service', body: 'A recurring programme may include agreed inspections, monitoring, treatment records and follow-up. We tailor visit frequency to the site rather than applying a generic schedule.' }
    ],
    faqs: [
      { question: 'Can you attend outside business hours?', answer: 'Appointments outside business hours can be discussed and are subject to availability.' },
      { question: 'Can you quote multiple locations?', answer: 'Yes. Share each address, property type and any existing service schedule so each site can be assessed.' }
    ]
  },
  {
    slug: 'ant-control', title: 'Ant Control in Melbourne', group: 'Pest control',
    summary: 'Identify recurring trails and the conditions attracting ants to your property.',
    intro: 'Ant trails can return after the visible insects are removed because a colony may be active elsewhere. We assess where ants are travelling, likely entry points and what may be attracting them before discussing treatment.',
    sections: [
      { heading: 'Treatment shaped by the activity', body: 'Different ant species and nesting habits call for different methods. Where suitable, treatment may involve professional baits, targeted treatment of trails and entry areas, or work on accessible outdoor nesting sites.' },
      { heading: 'Help reduce repeat activity', body: 'Sealing suitable gaps, cleaning food spills, repairing leaks and keeping vegetation from touching the building may reduce new activity. We explain what to expect after treatment and whether monitoring or a follow-up is recommended.' }
    ],
    faqs: [
      { question: 'Why do ants return after spraying?', answer: 'Visible workers may be only part of a colony. The source may remain active or new ants may enter from outside.' },
      { question: 'How much does ant treatment cost?', answer: 'The quote depends on property size, nest access and activity. Eligible general treatments start from $180.' }
    ]
  },
  {
    slug: 'cockroach-control', title: 'Cockroach Treatment in Melbourne', group: 'Pest control',
    summary: 'Assess cockroach activity and target likely harbourage around homes and businesses.',
    intro: 'A cockroach seen at night can point to activity behind appliances, beneath sinks or inside cupboard gaps. Identifying the species and likely hiding places helps determine an appropriate treatment.',
    sections: [
      { heading: 'Treat the source of activity', body: 'We inspect likely harbourage, discuss recent sightings and consider conditions that may sustain the infestation. Depending on the findings, work may include professional baits, targeted crack-and-crevice applications and monitoring.' },
      { heading: 'Preparation and follow-up', body: 'We explain what to do around cupboards, appliances and food storage. Established German cockroach activity may need further assessment or visits; the treatment scope is agreed before work starts.' }
    ],
    faqs: [
      { question: 'Is one treatment enough?', answer: 'Sometimes. Established German cockroach activity often needs further assessment or visits.' },
      { question: 'Do you treat restaurants?', answer: 'Yes, subject to agreed access, food protection requirements and service scheduling.' }
    ]
  },
  {
    slug: 'rodent-control', title: 'Rat and Mouse Control in Melbourne', group: 'Pest control',
    summary: 'Inspect signs of rodents, likely entry routes and conditions that may sustain activity.',
    intro: 'Scratching sounds, droppings or gnawed packaging can indicate rodent activity. Understanding how rats or mice move around a property is an important part of addressing the animals already inside.',
    sections: [
      { heading: 'A considered control plan', body: 'We inspect accessible areas for signs, food sources, shelter and possible entry routes. Depending on the site, a programme may involve suitable traps, secured bait stations or monitoring, with placement considered around occupants, pets and site conditions.' },
      { heading: 'Plan entry prevention carefully', body: 'We can identify potential exclusion measures, such as gaps around doors or services. The sequence matters: an occupied entry point should not simply be sealed without considering whether animals remain inside.' }
    ],
    faqs: [
      { question: 'Will rodents disappear immediately?', answer: 'Timing varies. Monitoring and follow-up may be needed to assess progress.' },
      { question: 'Are bait stations safe around pets?', answer: 'No rodenticide is risk-free. We assess placement, explain precautions and ask that children and pets stay away from stations.' }
    ]
  },
  {
    slug: 'spider-control', title: 'Spider Control for Melbourne Properties', group: 'Pest control',
    summary: 'Assess recurring spider activity around indoor rooms, entrances and outdoor areas.',
    intro: 'Spiders are a normal part of the outdoor environment, but repeated activity around entrances, play areas or indoor rooms can be concerning. We assess where they are appearing and what conditions may contribute.',
    sections: [
      { heading: 'Focus on problem areas', body: 'Spiders may shelter beneath eaves, around outdoor furniture, in sheds and near windows. We consider the species, access, insect prey and surrounding conditions before recommending treatment or housekeeping advice.' },
      { heading: 'Reduce suitable hiding places', body: 'Moving stored items away from walls, reducing clutter and managing insects attracted to outdoor lights may help limit activity. Avoid handling unidentified spiders or reaching into suspected hiding places.' }
    ],
    faqs: [
      { question: 'Can treatment stop every spider entering?', answer: 'No. New spiders can move in from outside; prevention and monitoring are part of ongoing management.' },
      { question: 'What if someone has been bitten?', answer: 'Seek appropriate medical advice. For a serious reaction or medical emergency, call 000.' }
    ]
  },
  {
    slug: 'bed-bug-control', title: 'Bed Bug Inspection and Treatment in Melbourne', group: 'Pest control',
    summary: 'Inspect sleeping areas and nearby hiding places before choosing a treatment plan.',
    intro: 'Bites or marks on bedding do not confirm bed bugs. These insects are difficult to locate and often hide close to where people sleep, so an inspection helps establish the cause before treatment.',
    sections: [
      { heading: 'Inspect before treating', body: 'We look for evidence around mattress seams, bed frames and nearby furniture, then assess the affected rooms and accessible hiding places. The plan depends on the extent of activity and furnishings involved.' },
      { heading: 'Prepare carefully', body: 'We explain how to prepare bedding, clothing and belongings for the selected treatment. Avoid moving potentially infested furniture into unaffected rooms or applying household sprays before the visit.' }
    ],
    faqs: [
      { question: 'Can bites confirm bed bugs?', answer: 'No. Skin reactions have many possible causes. Physical evidence and an inspection are more useful.' },
      { question: 'Will one visit eliminate an infestation?', answer: 'Not always. Further inspection or treatment may be necessary.' }
    ]
  },
  {
    slug: 'flea-control', title: 'Flea and Tick Control in Melbourne', group: 'Pest control',
    summary: 'Assess affected rooms and pet areas, with preparation and aftercare for the treatment.',
    intro: 'Fleas can keep appearing after pets have been treated because immature stages may develop in carpets, bedding and sheltered areas. Tick concerns need a separate assessment of the pest, host and surrounding environment.',
    sections: [
      { heading: 'Assess indoor and outdoor areas', body: 'We ask where activity occurs, whether animals use the property and whether flea treatment has already been carried out. The inspection may include carpeted rooms, pet resting areas, furniture surrounds and relevant outdoor locations.' },
      { heading: 'Preparation supports treatment', body: 'A flea treatment may use products suited to different stages of the life cycle. We provide instructions for preparation and cleaning; follow-up may be needed where activity is established.' }
    ],
    faqs: [
      { question: 'Why are fleas appearing after treatment?', answer: 'Immature stages may continue developing, so activity may not stop immediately. Follow the aftercare instructions and contact us if it persists.' },
      { question: 'Do you offer end-of-lease flea treatments?', answer: 'Yes. Share the property manager’s requirements so we can quote the appropriate service.' }
    ]
  },
  {
    slug: 'wasp-control', title: 'Wasp Nest Treatment in Melbourne', group: 'Pest control',
    summary: 'Assess wasp activity and nest location before discussing safe treatment options.',
    intro: 'Repeated wasp traffic around a wall opening, garden bed or roofline may point to a nearby nest. Some wasps can become defensive if a nest is disturbed, so keep a safe distance and do not block a suspected entrance.',
    sections: [
      { heading: 'Identify the activity first', body: 'We assess the location and identify whether the insects are wasps or another species. Access, nest position and nearby occupants influence what treatment may be suitable.' },
      { heading: 'Keep people clear of the area', body: 'Keep children and pets away from the suspected nest and avoid disturbing it. Urgent or same-day attendance can be discussed, subject to availability.' }
    ],
    faqs: [
      { question: 'Do you remove every nest?', answer: 'Removal depends on safe access and location. Treatment does not automatically include opening walls or roof structures.' },
      { question: 'What if someone has a severe reaction to a sting?', answer: 'Call 000 for a medical emergency. Pest treatment is not medical care.' }
    ]
  },
  {
    slug: 'bee-management', title: 'Bee Swarm and Hive Management in Melbourne', group: 'Pest control',
    summary: 'Assess whether activity is a temporary swarm or a colony established in a structure.',
    intro: 'A cluster of bees in a tree may be a temporary swarm, while repeated movement into a roof or wall cavity may indicate an established colony. The appropriate response depends on the species, location and access.',
    sections: [
      { heading: 'Understand the bee activity', body: 'We discuss where the bees are gathering and whether they appear to be moving into a building. Identification helps distinguish bees from wasps and guides the next step.' },
      { heading: 'Discuss suitable options', body: 'Where practical, relocation may be considered. Availability, safe access and any required specialist authorisations affect what work can be offered; structural access or honeycomb removal may require separate work.' }
    ],
    faqs: [
      { question: 'Can a swarm be relocated?', answer: 'Some accessible honey bee swarms may be collected by a beekeeper. Options depend on the colony and its position.' },
      { question: 'Are bees the same as European wasps?', answer: 'No. Identification matters because their behaviour and appropriate management differ.' }
    ]
  },
  {
    slug: 'silverfish-control', title: 'Silverfish Control in Melbourne', group: 'Pest control',
    summary: 'Investigate silverfish activity in cupboards, wardrobes and storage areas.',
    intro: 'Silverfish can go unnoticed until a cupboard is opened or stored boxes are moved. They prefer sheltered spaces and may feed on paper, adhesives and some textiles.',
    sections: [
      { heading: 'Look for conditions that support activity', body: 'Activity may occur in bathrooms, wardrobes, bookshelves, roof spaces and storage rooms. Humidity, clutter and undisturbed belongings can contribute, although some species tolerate drier areas.' },
      { heading: 'Make the affected areas accessible', body: 'We assess the reported activity and explain which areas need to be accessible for the agreed service. Reducing clutter and managing moisture may help in some settings.' }
    ],
    faqs: [
      { question: 'Can silverfish damage books?', answer: 'They can damage paper and related materials over time, especially in undisturbed storage.' },
      { question: 'Will reducing moisture solve the problem?', answer: 'It may help with some species and conditions, but may not resolve an established infestation by itself.' }
    ]
  },
  {
    slug: 'carpet-beetle-control', title: 'Carpet Beetle Treatment in Melbourne', group: 'Pest control',
    summary: 'Identify carpet beetle larvae and assess damage to textiles, carpets and stored items.',
    intro: 'Small holes in woollen clothing or irregular patches in carpet can be caused by carpet beetle larvae. Similar damage can have other causes, so identifying the pest is an important first step.',
    sections: [
      { heading: 'Find the source', body: 'We assess affected textiles, carpet edges, storage areas and other accessible places where larvae may feed. Natural fibres, lint, hair and other animal-derived material can support activity.' },
      { heading: 'Protect belongings', body: 'The treatment plan depends on the areas affected and the material involved. We discuss access and preparation before work; existing damage may need separate repair or replacement.' }
    ],
    faqs: [
      { question: 'Are adult beetles responsible for carpet damage?', answer: 'The larvae are generally the damaging stage.' },
      { question: 'Does seeing one beetle mean there is an infestation?', answer: 'Not necessarily. Evidence of larvae or damage helps determine whether treatment is needed.' }
    ]
  },
  {
    slug: 'carpet-moth-control', title: 'Carpet and Clothes Moth Treatment in Melbourne', group: 'Pest control',
    summary: 'Assess textile moth activity around rugs, carpets, wardrobes and stored clothing.',
    intro: 'Carpet and clothes moths can develop in places that receive little disturbance, including beneath furniture, around rug edges and inside wardrobes. Damage may only become visible when items are moved.',
    sections: [
      { heading: 'Identify the textile pest', body: 'Textile moth larvae may feed on animal-derived fibres such as wool, hair and feathers. We assess signs such as larval cases, webbing and irregular damage before recommending a treatment.' },
      { heading: 'Treat the affected area', body: 'The work is planned around where activity is found and which materials are affected. Treatment addresses the pest; repair or replacement of damaged fabric is separate.' }
    ],
    faqs: [
      { question: 'Will treatment repair damaged fabric?', answer: 'No. Treatment addresses the pest; existing damage may need separate repair or replacement.' },
      { question: 'Do you treat pantry moths?', answer: 'Contact us with a description or photo first. Stored-food pests need a different approach.' }
    ]
  },
  {
    slug: 'millipede-control', title: 'Millipede Control for Melbourne Properties', group: 'Pest control',
    summary: 'Reduce millipede entry and seasonal nuisance around doors, garages and outdoor areas.',
    intro: 'Millipedes can gather around entrances and garages when outdoor conditions favour their movement. They usually live outside and feed on decaying plant material, but may become a nuisance indoors.',
    sections: [
      { heading: 'Understand why they are coming inside', body: 'Damp garden beds, leaf litter, sheltered areas and gaps beneath doors can contribute to activity. Some millipedes are also attracted to light at night.' },
      { heading: 'Manage seasonal activity', body: 'We assess relevant entry areas and discuss suitable treatment, door seals, lighting, drainage and organic debris. Nearby outdoor populations can continue moving onto a property, so renewed activity may occur.' }
    ],
    faqs: [
      { question: 'Do millipedes damage houses?', answer: 'They are generally a nuisance rather than a structural timber pest.' },
      { question: 'Why might they appear again after treatment?', answer: 'Seasonal movement, moisture and nearby populations can lead to renewed activity.' }
    ]
  },
  {
    slug: 'mealybug-control', title: 'Mealybug Assessment and Management', group: 'Pest control',
    summary: 'Assess cottony clusters on ornamental plants and discuss suitable management options.',
    intro: 'Mealybugs are sap-feeding insects that can look like small white cottony clusters on plant stems and leaf joints. Heavy activity may affect plant vigour, and sticky honeydew can attract ants.',
    sections: [
      { heading: 'Identify the plant pest', body: 'Different insects can leave similar-looking deposits. Tell us which plants are affected, whether they are indoors or outdoors and what products have already been applied.' },
      { heading: 'Confirm the service scope', body: 'Plant species, the pest and permitted product uses determine whether a management option is suitable. Agricultural, horticultural and food-crop requirements are not automatically included.' }
    ],
    faqs: [
      { question: 'Why are ants visiting my plants?', answer: 'Ants may be attracted to honeydew produced by sap-feeding insects such as mealybugs.' },
      { question: 'Can you treat edible plants?', answer: 'Ask us first so we can confirm whether proposed work is permitted and within scope.' }
    ]
  },
  {
    slug: 'possum-management', title: 'Possum Management in Melbourne', group: 'Pest control',
    summary: 'Discuss roof noises and identify whether the activity may involve a possum or rodent.',
    intro: 'Noises in a roof at night may come from a possum, rat or another animal. Identifying the animal is important before trying to prevent access because native possums are protected wildlife in Victoria.',
    sections: [
      { heading: 'Assess the animal and entry point', body: 'Repeated movement after dark, calls, droppings and visible entry points can help identify the source. We can discuss reported activity and accessible areas where appropriate.' },
      { heading: 'Keep any work within authorised scope', body: 'Possum management is subject to Victorian wildlife rules and relevant licence conditions. We confirm whether suitable options are available and authorised before any work begins. Do not trap, poison or relocate a possum yourself.' }
    ],
    faqs: [
      { question: 'Can a possum be released far from my house?', answer: 'Relocation is restricted in Victoria. Handling and release must comply with applicable wildlife rules.' },
      { question: 'Will blocking the entry hole solve the issue?', answer: 'Entry prevention needs to be planned so animals are not trapped inside. Repairs may require a separate quote or trade.' }
    ]
  },
  {
    slug: 'termite-inspections', title: 'Termite Inspections in Melbourne', group: 'Termite services',
    summary: 'Assess accessible areas for termite evidence, timber damage and conditions that increase risk.',
    intro: 'Termites can remain concealed in timber or behind building finishes. An inspection helps identify visible evidence and understand potential risks, although concealed or inaccessible areas may limit what can be observed.',
    sections: [
      { heading: 'What an inspection covers', body: 'The agreed scope may include internal rooms, accessible roof or subfloor areas, the building perimeter and nearby conditions. We look for current or past activity, visible damage, moisture and observable issues affecting an existing management system.' },
      { heading: 'Understand the findings', body: 'We explain observations, limitations and recommendations, including whether further investigation or treatment may be needed. A visual inspection cannot guarantee concealed termites are absent and is not a structural assessment.' }
    ],
    faqs: [
      { question: 'How often should a property be inspected?', answer: 'Regular inspections, often at intervals of no more than 12 months, are recommended. Risk and system requirements may justify shorter intervals.' },
      { question: 'Is an inspection the same as treatment?', answer: 'No. If activity is found, treatment options are assessed and quoted separately.' }
    ]
  },
  {
    slug: 'termite-treatment', title: 'Treatment for Active Termite Infestations', group: 'Termite services',
    summary: 'Assess suspected termite activity and discuss treatment options for the property.',
    intro: 'If you find suspected termites, avoid breaking shelter tubes, removing timber or applying household insecticides. Leaving the evidence undisturbed can help with a professional assessment.',
    sections: [
      { heading: 'Assess before choosing treatment', body: 'We consider evidence of activity, building construction and accessible areas before discussing suitable options. Depending on the site, treatment may involve professional baiting, targeted treatment or a method intended to reduce concealed entry.' },
      { heading: 'Current activity and future protection', body: 'An active infestation treatment and a long-term management system serve different purposes. We explain follow-up requirements and quote them separately where needed. Existing structural damage may need assessment by a suitable building professional.' }
    ],
    faqs: [
      { question: 'Can I spray suspected termites myself?', answer: 'Leave suspected activity undisturbed until it has been assessed.' },
      { question: 'What does termite treatment cost?', answer: 'Treatment is quoted after the site and suitable approach have been assessed. General pest starting prices do not apply.' }
    ]
  },
  {
    slug: 'termite-prevention', title: 'Reduce the Risk of Termite Damage', group: 'Termite services',
    summary: 'Combine property maintenance, regular inspections and suitable management planning.',
    intro: 'You do not need to wait until termites are found to take action. Maintenance, regular inspections and an appropriate termite management system can help reduce the chance of concealed activity going unnoticed.',
    sections: [
      { heading: 'Review conditions around the property', body: 'Timber in contact with soil, leaking plumbing, poor drainage and obstructed inspection zones can contribute to risk or make activity harder to detect. Renovations and landscaping can also affect existing systems.' },
      { heading: 'Plan maintenance and inspection', body: 'Keep inspection zones clear where applicable, repair leaks and avoid storing untreated timber against the building. Check system requirements before changing landscaping, paving or soil levels.' }
    ],
    faqs: [
      { question: 'Does a management system make a home termite-proof?', answer: 'No. Systems can reduce risk and help reveal entry; regular inspections remain important.' },
      { question: 'Can general insect spraying prevent termites?', answer: 'General pest treatment is not a substitute for an assessed termite management programme.' }
    ]
  },
  {
    slug: 'termite-barriers', title: 'Termite Management Systems for Melbourne Properties', group: 'Termite services',
    summary: 'Discuss management options suited to the building design, foundation and site conditions.',
    intro: 'A termite management system is not one-size-fits-all. Building design, foundation, access, site conditions and construction stage influence which options may be suitable.',
    sections: [
      { heading: 'Existing buildings and new construction', body: 'For existing properties, options may include an appropriate chemical management system or monitoring and baiting arrangement. New builds and extensions need planning around the project, construction details and system requirements.' },
      { heading: 'Understand maintenance requirements', body: 'Different systems have different inspection, maintenance and renewal requirements. We explain the relevant documentation and conditions that can affect ongoing performance; active termite activity may need separate treatment.' }
    ],
    faqs: [
      { question: 'Which termite barrier is best?', answer: 'There is no universal answer. The building, site and protection objectives need to be assessed.' },
      { question: 'Can you work with my builder?', answer: 'Share the project and construction stage so the requested scope and authorisations can be confirmed.' }
    ]
  },
  {
    slug: 'pre-purchase-inspection', title: 'Pre-purchase Timber Pest Inspections', group: 'Termite services',
    summary: 'Check accessible areas for visible timber pest activity and conditions before you buy.',
    intro: 'A well-presented property does not show everything about its timber condition. A pre-purchase timber pest inspection can identify visible evidence of activity or damage and conditions that may increase future risk.',
    sections: [
      { heading: 'Agree the inspection scope', body: 'We assess relevant accessible areas for evidence of timber pests within the agreed scope, and explain any limitations caused by furnishings, construction or safety restrictions.' },
      { heading: 'Arrange access around your deadline', body: 'Tell us the property address, agent contact and inspection deadline. We confirm availability and report scope before booking. A timber pest inspection does not establish structural adequacy; a separate building inspection may be appropriate.' }
    ],
    faqs: [
      { question: 'Is this a combined building and pest inspection?', answer: 'This is a timber pest inspection. A building inspection is separate unless specifically arranged.' },
      { question: 'Can it guarantee there are no termites?', answer: 'No. Concealed activity and inaccessible areas are limitations of a non-invasive inspection.' }
    ]
  },
  {
    slug: 'end-of-lease-pest-control', title: 'End-of-Lease Pest and Flea Treatments', group: 'Property services',
    summary: 'Arrange an agreed pest service around cleaning, vacating and key return.',
    intro: 'Moving out often means coordinating cleaning, key return and final inspections. If a pest service has been requested or is needed in your circumstances, we can discuss suitable work around your move-out date.',
    sections: [
      { heading: 'Match the service to the request', body: 'Share any written request from your property manager, property details and existing pest activity. Not every renter needs pest control, and a standard flea treatment differs from treatment of an established infestation.' },
      { heading: 'Coordinate timing and access', body: 'We explain which areas need access and when the appointment should happen in relation to cleaning and vacating. Let us know if furniture remains or pets lived at the property; pet treatment should be arranged through a veterinarian.' }
    ],
    faqs: [
      { question: 'Does every tenant need an end-of-lease pest treatment?', answer: 'No. Requirements depend on the circumstances and applicable tenancy rules. Ask your property manager if you are unsure.' },
      { question: 'Does pest treatment guarantee my bond return?', answer: 'No. Bond matters depend on the tenancy and other property conditions.' }
    ]
  }
];

export const serviceGroups = [
  { title: 'Pest control', description: 'Treatment and advice for common household and workplace pests.', services: servicePages.filter(service => service.group === 'Pest control') },
  { title: 'Termite services', description: 'Inspections, active treatments and planning for termite risk.', services: servicePages.filter(service => service.group === 'Termite services') },
  { title: 'Property services', description: 'Pest services shaped around residential, commercial and rental properties.', services: servicePages.filter(service => service.group === 'Property services') }
];
