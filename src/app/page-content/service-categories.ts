import { isHidden } from '../hidden-services';

export interface ServiceSummary { slug: string; title: string; text: string; }

/** The services page, group by group. Other pages list the same cards under "Other pest control services". */
const categories: { id: string; title: string; text: string; services: ServiceSummary[] }[] = [
  {
    id: 'all-services', title: 'General pest control',
    text: 'Find the right treatment for common household and commercial pests.',
    services: [
      { slug: 'general-pest-control', title: 'General pest control', text: 'Targeted treatment for selected common household pests, with scope confirmed before booking.' },
      { slug: 'ant-control', title: 'Ant control', text: 'Assessment of ant trails, nesting activity and entry points around homes and businesses.' },
      { slug: 'cockroach-control', title: 'Cockroach control', text: 'Species-based treatment for cockroaches in kitchens, bathrooms and concealed breeding areas.' },
      { slug: 'silverfish-control', title: 'Silverfish control', text: 'Targeted management of silverfish affecting stored paper, clothing and sheltered areas.' },
      { slug: 'spider-control', title: 'Spider control', text: 'Management of recurring spider activity and webs around buildings and outdoor areas.' }
    ]
  },
  {
    id: 'rodents-timber', title: 'Rodents and timber pests',
    text: 'Inspection and treatment enquiries for rodent activity and timber pest concerns. Specialist scope and authorisations are confirmed before booking.',
    services: [
      { slug: 'pre-purchase-inspection', title: 'Pre-purchase timber pest inspection', text: 'Discuss inspection scope, access, reporting and limitations before buying a property.' },
      { slug: 'rodent-control', title: 'Rat and mouse control', text: 'Assessment of rodent activity, entry routes, monitoring and suitable control options.' },
      { slug: 'termite-inspections', title: 'Termite inspection', text: 'Assessment of accessible areas for signs of timber pest activity and conducive conditions.' },
      { slug: 'termite-prevention', title: 'Termite prevention', text: 'Explore property-specific termite management systems, maintenance and risk reduction.' },
      { slug: 'termite-treatment', title: 'Termite treatment', text: 'Assessment and treatment planning for suspected or confirmed active termites.' }
    ]
  },
  {
    id: 'indoor-services', title: 'Specialist indoor treatments',
    text: 'Targeted services for particular indoor pest concerns and rental properties.',
    services: [
      { slug: 'bed-bug-control', title: 'Bed bug control', text: 'Inspection, preparation and targeted treatment of bed bugs in bedrooms and accommodation.' },
      { slug: 'carpet-beetle-control', title: 'Carpet beetle control', text: 'Identify larvae and sources affecting carpets, wool, stored clothing and furnishings.' },
      { slug: 'carpet-moth-control', title: 'Carpet moth control', text: 'Assess textile moth activity around rugs, carpets, wardrobes and stored clothing.' },
      { slug: 'end-of-lease-pest-control', title: 'End-of-lease pest control', text: 'Arrange the appropriate pest treatment for your rental property and agreed move-out requirements.' },
      { slug: 'flea-control', title: 'Flea and tick control', text: 'Environmental flea treatment enquiries and suitable assessment of tick activity.' }
    ]
  },
  {
    id: 'specialist-enquiries', title: 'Outdoor and specialist enquiries',
    text: 'Bee and mealybug enquiries may require specialist qualifications or referral. Direct availability and appropriate authorisations are confirmed before booking.',
    services: [
      { slug: 'bee-management', title: 'Bee management', text: 'Discuss bee identification, swarm or hive activity and suitable specialist options.' },
      { slug: 'mealybug-control', title: 'Mealybug management', text: 'Assessment of affected plants and appropriate horticultural guidance or specialist referral.' },
      { slug: 'millipede-control', title: 'Millipede control', text: 'Identify moisture, shelter and building entry conditions contributing to recurring millipedes.' },
      { slug: 'possum-management', title: 'Possum management', text: 'Discuss roof activity and lawful, humane specialist management options.' },
      { slug: 'wasp-control', title: 'Wasp management', text: 'Assessment of suspected wasp nests, safe access and suitable treatment options.' }
    ]
  }
];

export const serviceCategories = categories.map(category => ({
  ...category, services: category.services.filter(service => !isHidden(service.slug))
}));

/** How many services are offered, for "View all … services". */
export const serviceCount = serviceCategories.reduce((total, category) => total + category.services.length, 0);
