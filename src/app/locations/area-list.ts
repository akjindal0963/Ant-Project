// Keep the full suburb descriptions in the lazy location page.
export const areaList = [
  { slug: 'werribee', name: 'Werribee', region: 'Western suburbs' },
  { slug: 'tarneit', name: 'Tarneit', region: 'Western suburbs' },
  { slug: 'truganina', name: 'Truganina', region: 'Western suburbs' },
  { slug: 'point-cook', name: 'Point Cook', region: 'Western suburbs' },
  { slug: 'hoppers-crossing', name: 'Hoppers Crossing', region: 'Western suburbs' },
  { slug: 'sunshine', name: 'Sunshine', region: 'Western suburbs' },
  { slug: 'melton', name: 'Melton', region: 'Western suburbs' },
  { slug: 'craigieburn', name: 'Craigieburn', region: 'Northern suburbs' },
  { slug: 'epping', name: 'Epping', region: 'Northern suburbs' },
  { slug: 'reservoir', name: 'Reservoir', region: 'Northern suburbs' },
  { slug: 'bundoora', name: 'Bundoora', region: 'Northern suburbs' },
  { slug: 'preston', name: 'Preston', region: 'Northern suburbs' },
  { slug: 'thomastown', name: 'Thomastown', region: 'Northern suburbs' },
  { slug: 'south-morang', name: 'South Morang', region: 'Northern suburbs' },
  { slug: 'box-hill', name: 'Box Hill', region: 'Eastern suburbs' },
  { slug: 'doncaster', name: 'Doncaster', region: 'Eastern suburbs' },
  { slug: 'ringwood', name: 'Ringwood', region: 'Eastern suburbs' },
  { slug: 'blackburn', name: 'Blackburn', region: 'Eastern suburbs' },
  { slug: 'glen-waverley', name: 'Glen Waverley', region: 'Eastern suburbs' },
  { slug: 'bayswater', name: 'Bayswater', region: 'Eastern suburbs' },
  { slug: 'dandenong', name: 'Dandenong', region: 'South-eastern suburbs' },
  { slug: 'clayton', name: 'Clayton', region: 'South-eastern suburbs' },
  { slug: 'cranbourne', name: 'Cranbourne', region: 'South-eastern suburbs' },
  { slug: 'berwick', name: 'Berwick', region: 'South-eastern suburbs' },
  { slug: 'pakenham', name: 'Pakenham', region: 'South-eastern suburbs' },
  { slug: 'frankston', name: 'Frankston', region: 'South-eastern suburbs' },
  { slug: 'melbourne-cbd', name: 'Melbourne CBD', region: 'Inner Melbourne' },
  { slug: 'richmond', name: 'Richmond', region: 'Inner Melbourne' },
  { slug: 'carlton', name: 'Carlton', region: 'Inner Melbourne' },
  { slug: 'brunswick', name: 'Brunswick', region: 'Inner Melbourne' },
  { slug: 'southbank', name: 'Southbank', region: 'Inner Melbourne' },
  { slug: 'port-melbourne', name: 'Port Melbourne', region: 'Inner Melbourne' },
  { slug: 'caroline-springs', name: 'Caroline Springs', region: 'Western suburbs' },
] as const;

export const serviceAreaGroups = ['Western suburbs', 'Northern suburbs', 'Eastern suburbs', 'South-eastern suburbs', 'Inner Melbourne'] as const;

/** The 32 featured suburbs by region. Caroline Springs has a page too, reached from the menu and the suburb search. */
export const featuredAreas = serviceAreaGroups.map(region => ({
  region,
  areas: areaList.filter(area => area.region === region && area.slug !== 'caroline-springs').sort((a, b) => a.name.localeCompare(b.name))
}));
