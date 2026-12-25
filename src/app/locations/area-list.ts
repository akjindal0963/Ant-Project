// The suburbs with a page of their own. Their full descriptions stay in the lazy location page.
// x and y are their places on the suburb map, as in page-content/serviced-suburbs.ts.
export const areaList = [
  { slug: 'werribee', name: 'Werribee', region: 'Western suburbs', postcode: '3030', x: 93, y: 250 },
  { slug: 'tarneit', name: 'Tarneit', region: 'Western suburbs', postcode: '3029', x: 101, y: 218 },
  { slug: 'truganina', name: 'Truganina', region: 'Western suburbs', postcode: '3029', x: 121, y: 206 },
  { slug: 'point-cook', name: 'Point Cook', region: 'Western suburbs', postcode: '3030', x: 133, y: 248 },
  { slug: 'hoppers-crossing', name: 'Hoppers Crossing', region: 'Western suburbs', postcode: '3029', x: 112, y: 233 },
  { slug: 'sunshine', name: 'Sunshine', region: 'Western suburbs', postcode: '3020', x: 170, y: 191 },
  { slug: 'melton', name: 'Melton', region: 'Western suburbs', postcode: '3337', x: 68, y: 137 },
  { slug: 'craigieburn', name: 'Craigieburn', region: 'Northern suburbs', postcode: '3064', x: 204, y: 88 },
  { slug: 'epping', name: 'Epping', region: 'Northern suburbs', postcode: '3076', x: 249, y: 115 },
  { slug: 'reservoir', name: 'Reservoir', region: 'Northern suburbs', postcode: '3073', x: 242, y: 153 },
  { slug: 'bundoora', name: 'Bundoora', region: 'Northern suburbs', postcode: '3083', x: 263, y: 144 },
  { slug: 'preston', name: 'Preston', region: 'Northern suburbs', postcode: '3072', x: 240, y: 167 },
  { slug: 'thomastown', name: 'Thomastown', region: 'Northern suburbs', postcode: '3074', x: 243, y: 136 },
  { slug: 'south-morang', name: 'South Morang', region: 'Northern suburbs', postcode: '3752', x: 273, y: 113 },
  { slug: 'box-hill', name: 'Box Hill', region: 'Eastern suburbs', postcode: '3128', x: 288, y: 208 },
  { slug: 'doncaster', name: 'Doncaster', region: 'Eastern suburbs', postcode: '3108', x: 289, y: 190 },
  { slug: 'ringwood', name: 'Ringwood', region: 'Eastern suburbs', postcode: '3134', x: 333, y: 204 },
  { slug: 'blackburn', name: 'Blackburn', region: 'Eastern suburbs', postcode: '3130', x: 300, y: 208 },
  { slug: 'glen-waverley', name: 'Glen Waverley', region: 'Eastern suburbs', postcode: '3150', x: 306, y: 240 },
  { slug: 'bayswater', name: 'Bayswater', region: 'Eastern suburbs', postcode: '3153', x: 347, y: 222 },
  { slug: 'dandenong', name: 'Dandenong', region: 'South-eastern suburbs', postcode: '3175', x: 325, y: 294 },
  { slug: 'clayton', name: 'Clayton', region: 'South-eastern suburbs', postcode: '3168', x: 290, y: 260 },
  { slug: 'cranbourne', name: 'Cranbourne', region: 'South-eastern suburbs', postcode: '3977', x: 352, y: 356 },
  { slug: 'berwick', name: 'Berwick', region: 'South-eastern suburbs', postcode: '3806', x: 379, y: 325 },
  { slug: 'pakenham', name: 'Pakenham', region: 'South-eastern suburbs', postcode: '3810', x: 434, y: 339 },
  { slug: 'frankston', name: 'Frankston', region: 'South-eastern suburbs', postcode: '3199', x: 296, y: 379 },
  { slug: 'melbourne-cbd', name: 'Melbourne CBD', region: 'Inner Melbourne', postcode: '3000', x: 222, y: 205 },
  { slug: 'richmond', name: 'Richmond', region: 'Inner Melbourne', postcode: '3121', x: 239, y: 208 },
  { slug: 'carlton', name: 'Carlton', region: 'Inner Melbourne', postcode: '3053', x: 224, y: 198 },
  { slug: 'brunswick', name: 'Brunswick', region: 'Inner Melbourne', postcode: '3056', x: 222, y: 181 },
  { slug: 'southbank', name: 'Southbank', region: 'Inner Melbourne', postcode: '3006', x: 223, y: 211 },
  { slug: 'port-melbourne', name: 'Port Melbourne', region: 'Inner Melbourne', postcode: '3207', x: 211, y: 217 },
  { slug: 'caroline-springs', name: 'Caroline Springs', region: 'Western suburbs', postcode: '3023', x: 131, y: 163 },
] as const;

export const serviceAreaGroups = ['Western suburbs', 'Northern suburbs', 'Eastern suburbs', 'South-eastern suburbs', 'Inner Melbourne'] as const;

/** The suburbs with a page of their own, by region. */
export const featuredAreas = serviceAreaGroups.map(region => ({
  region, areas: areaList.filter(area => area.region === region).sort((a, b) => a.name.localeCompare(b.name))
}));
