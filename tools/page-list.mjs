// Runs before every `npm run build`. It reads the list of pages from the app itself, so a new
// page needs no extra step here, and writes three files that must always agree with it:
//
//   prerender-routes.txt              the pages Angular writes out as finished HTML
//   src/legacy-routes/_redirects      what Cloudflare answers at each address
//   src/legacy-routes/sitemap.xml     the pages search engines are told about
import { readFileSync, writeFileSync } from 'node:fs';

const site = 'https://a1termiteandpestcontrol.com.au';
const root = new URL('../', import.meta.url);
const read = path => readFileSync(new URL('src/app/' + path, root), 'utf8');
const names = (path, pattern) => [...read(path).matchAll(pattern)].map(match => match[1]);

const hidden = [...read('hidden-services.ts').match(/hiddenServices[^=]*=\s*\[([^\]]*)\]/)[1].matchAll(/'([a-z0-9-]+)'/g)].map(match => match[1]);
const movedPages = Object.fromEntries([...read('hidden-services.ts').match(/movedPages[^=]*=\s*\{([^}]*)\}/)[1].matchAll(/'([a-z0-9-]+)': '([a-z0-9-]+)'/g)].map(match => [match[1], match[2]]));
const pages = names('page-content/page-loaders.ts', /'([a-z0-9-]+)': \(\) => import/g);
const services = names('service-page/service-list.ts', /slug: '([a-z0-9-]+)'/g);
const suburbs = names('locations/area-list.ts', /slug: '([a-z0-9-]+)'/g);
if (!pages.length || !services.length || !suburbs.length) throw new Error('The page lists could not be read. Update the patterns in tools/page-list.mjs.');

/** Every page has one address. The others that lead to it are redirects. */
const addressOf = slug => {
  if (slug === 'pricing' || slug === 'privacy-policy') return '/' + slug;
  return (services.includes(slug) || slug.startsWith('commercial-') ? '/services/' : '/content/') + slug;
};
const addresses = ['/', '/services', ...pages.filter(slug => !hidden.includes(slug) && !movedPages[slug]).map(addressOf), ...suburbs.map(slug => '/service-areas/' + slug), '/image-credits', '/connect'];

/** Names used by the earlier website or in short links, and the page each one means today. */
const otherNames = {
  'about': 'about-us', 'contact': 'contact-us', 'privacy': 'privacy-policy', 'terms': 'terms-and-conditions',
  'ants': 'ant-control', 'bee-removal': 'bee-management', 'flea-and-tick-control': 'flea-control',
  'locations': 'service-areas', 'pest-control-pricing': 'pricing', 'possum-removal': 'possum-management',
  'pre-purchase-timber-pest-inspection': 'pre-purchase-inspection', 'termite-inspection': 'termite-inspections',
  'wasp-removal': 'wasp-control'
};

const moved = new Map([['/index.html', '/'], ['/content/home', '/'], ['/services.html', '/services'], ['/image-credits.html', '/image-credits']]);
const alsoAt = (name, address) => [`/${name}`, `/${name}.html`].forEach(old => old !== address && moved.set(old, address));
for (const slug of pages) {
  const address = addressOf(slug);
  alsoAt(slug, address);
  for (const folder of ['/services/', '/content/']) if (folder + slug !== address) moved.set(folder + slug, address);
}
for (const [name, slug] of Object.entries(otherNames)) alsoAt(name, addressOf(slug));
for (const slug of suburbs) alsoAt('pest-control-' + slug, '/service-areas/' + slug);

// A service not offered yet has no page for now. 302: the move is temporary.
const temporary = new Set();
for (const slug of hidden) {
  const address = addressOf(slug);
  for (const [old, target] of moved) if (target === address) { moved.set(old, '/services'); temporary.add(old); }
  for (const old of [address, address + '/']) { moved.set(old, '/services'); temporary.add(old); }
}

// Pages folded into another one. Protection plans is only put away, so its move is temporary.
for (const [slug, to] of Object.entries(movedPages)) {
  const address = addressOf(slug), target = addressOf(to);
  const older = [...moved].filter(([, at]) => at === address).map(([old]) => old);
  for (const old of [...older, address, address + '/']) {
    moved.set(old, target);
    if (slug === 'pest-protection-plans') temporary.add(old);
  }
}

const missing = '/404';
const rules = [
  '# Written by tools/page-list.mjs. Change that file, not this one.',
  '',
  '# Each page is a folder with its finished HTML inside. These rules open it at one address, without a slash at the end.',
  ...addresses.filter(address => address !== '/').flatMap(address => [`${address}  ${address}/  200`, `${address}/  ${address}  301`]),
  '',
  '# Earlier and shorter addresses.',
  ...[...moved].map(([old, address]) => `${old}  ${address}  ${temporary.has(old) ? 302 : 301}`),
  '',
  '# Anything else in these folders opens the "page not found" page.',
  ...['/services/*', '/content/*', '/service-areas/*'].map(folder => `${folder}  ${missing}/  200`)
];

const write = (path, lines) => writeFileSync(new URL(path, root), lines.join('\n') + '\n');
write('prerender-routes.txt', [...addresses, missing]);
write('src/legacy-routes/_redirects', rules);
write('src/legacy-routes/sitemap.xml', [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...addresses.map(address => `  <url><loc>${site}${address}</loc></url>`),
  '</urlset>'
]);
console.log(`${addresses.length} pages, ${moved.size} earlier addresses.`);
