import { isHidden } from '../hidden-services';

// Only summaries are needed by the navigation and the services grid.
export const serviceList = [
  { slug: 'general-pest-control', title: 'General Pest Control in Melbourne', group: 'Pest control', summary: 'A practical starting point for common insect activity around your home or workplace.' },
  { slug: 'residential-pest-control', title: 'Pest Control for Melbourne Homes', group: 'Property services', summary: 'Pest assessments for houses, units, apartments, townhouses and rental properties.' },
  { slug: 'commercial-pest-control', title: 'Commercial Pest Management in Melbourne', group: 'Property services', summary: 'One-off treatments and scheduled pest management arranged around your site and operating hours.' },
  { slug: 'ant-control', title: 'Ant Control in Melbourne', group: 'Pest control', summary: 'Identify recurring trails and the conditions attracting ants to your property.' },
  { slug: 'cockroach-control', title: 'Cockroach Treatment in Melbourne', group: 'Pest control', summary: 'Assess cockroach activity and target likely harbourage around homes and businesses.' },
  { slug: 'rodent-control', title: 'Rat and Mouse Control in Melbourne', group: 'Pest control', summary: 'Inspect signs of rodents, likely entry routes and conditions that may sustain activity.' },
  { slug: 'spider-control', title: 'Spider Control for Melbourne Properties', group: 'Pest control', summary: 'Assess recurring spider activity around indoor rooms, entrances and outdoor areas.' },
  { slug: 'bed-bug-control', title: 'Bed Bug Inspection and Treatment in Melbourne', group: 'Pest control', summary: 'Inspect sleeping areas and nearby hiding places before choosing a treatment plan.' },
  { slug: 'flea-control', title: 'Flea and Tick Control in Melbourne', group: 'Pest control', summary: 'Assess affected rooms and pet areas, with preparation and aftercare for the treatment.' },
  { slug: 'wasp-control', title: 'Wasp Nest Treatment in Melbourne', group: 'Pest control', summary: 'Assess wasp activity and nest location before discussing safe treatment options.' },
  { slug: 'bee-management', title: 'Bee Swarm and Hive Management in Melbourne', group: 'Pest control', summary: 'Assess whether activity is a temporary swarm or a colony established in a structure.' },
  { slug: 'silverfish-control', title: 'Silverfish Control in Melbourne', group: 'Pest control', summary: 'Investigate silverfish activity in cupboards, wardrobes and storage areas.' },
  { slug: 'carpet-beetle-control', title: 'Carpet Beetle Treatment in Melbourne', group: 'Pest control', summary: 'Identify carpet beetle larvae and assess damage to textiles, carpets and stored items.' },
  { slug: 'carpet-moth-control', title: 'Carpet and Clothes Moth Treatment in Melbourne', group: 'Pest control', summary: 'Assess textile moth activity around rugs, carpets, wardrobes and stored clothing.' },
  { slug: 'millipede-control', title: 'Millipede Control for Melbourne Properties', group: 'Pest control', summary: 'Reduce millipede entry and seasonal nuisance around doors, garages and outdoor areas.' },
  { slug: 'mealybug-control', title: 'Mealybug Assessment and Management', group: 'Pest control', summary: 'Assess cottony clusters on ornamental plants and discuss suitable management options.' },
  { slug: 'possum-management', title: 'Possum Management in Melbourne', group: 'Pest control', summary: 'Discuss roof noises and identify whether the activity may involve a possum or rodent.' },
  { slug: 'termite-inspections', title: 'Termite Inspections in Melbourne', group: 'Termite services', summary: 'Assess accessible areas for termite evidence, timber damage and conditions that increase risk.' },
  { slug: 'termite-treatment', title: 'Treatment for Active Termite Infestations', group: 'Termite services', summary: 'Assess suspected termite activity and discuss treatment options for the property.' },
  { slug: 'termite-prevention', title: 'Reduce the Risk of Termite Damage', group: 'Termite services', summary: 'Combine property maintenance, regular inspections and suitable management planning.' },
  { slug: 'termite-barriers', title: 'Termite Management Systems for Melbourne Properties', group: 'Termite services', summary: 'Discuss management options suited to the building design, foundation and site conditions.' },
  { slug: 'pre-purchase-inspection', title: 'Pre-purchase Timber Pest Inspections', group: 'Termite services', summary: 'Check accessible areas for visible timber pest activity and conditions before you buy.' },
  { slug: 'end-of-lease-pest-control', title: 'End-of-Lease Pest and Flea Treatments', group: 'Property services', summary: 'Arrange an agreed pest service around cleaning, vacating and key return.' },
] as const;

const offered = serviceList.filter(service => !isHidden(service.slug));

export const serviceGroups = [
  { title: 'Pest control', description: 'Treatment and advice for common household and workplace pests.', services: offered.filter(service => service.group === 'Pest control') },
  { title: 'Termite services', description: 'Inspections, active treatments and planning for termite risk.', services: offered.filter(service => service.group === 'Termite services') },
  { title: 'Property services', description: 'Pest services shaped around residential, commercial and rental properties.', services: offered.filter(service => service.group === 'Property services') }
];
