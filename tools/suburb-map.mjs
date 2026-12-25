// Runs before every `npm run build`. Draws the suburb map from the positions in
// src/app/page-content/serviced-suburbs.ts, one dot a suburb, so the picture follows the list.
import { readFileSync, writeFileSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const list = readFileSync(new URL('src/app/page-content/serviced-suburbs.ts', root), 'utf8');
const dots = [...list.matchAll(/^ {2}\S.*? [\d/]+ (\d+) (\d+)$/gm)].map(match => `M${match[1]} ${match[2]}h0`);
if (!dots.length) throw new Error('The suburb list could not be read. Update the pattern in tools/suburb-map.mjs.');

writeFileSync(new URL('src/assets/melbourne-suburbs.svg', root),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 620 562"><path d="${dots.join('')}" fill="none" stroke="#000" stroke-width="6.5" stroke-linecap="round"/></svg>\n`);
console.log(dots.length + ' suburbs on the map');
