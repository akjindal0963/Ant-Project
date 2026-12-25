import { areaList } from '../locations/area-list';
import type { ServicedSuburb } from './serviced-suburbs';

/** A serviced suburb, with the address of its own page if it has one. */
export type Suburb = ServicedSuburb & { slug?: string };

let suburbs: Promise<Suburb[]> | undefined;

/** The full list arrives with the first search, so it never holds up a page. */
export function loadSuburbs(): Promise<Suburb[]> {
  suburbs ??= import('./serviced-suburbs').then(({ servicedSuburbs }) => servicedSuburbs.map(suburb => ({
    ...suburb, slug: areaList.find(area => area.name === suburb.name || area.name === suburb.alias)?.slug
  })));
  // A dropped connection should not switch the search off for good.
  suburbs.catch(() => suburbs = undefined);
  return suburbs;
}

/** Reads "St. Kilda", "st kilda" and "Saint Kilda" the same way, and "Mt" as "Mount". */
export function simplify(text: string): string {
  return text.toLowerCase().replace(/\bmt\b/g, 'mount').replace(/\bsaint\b/g, 'st').replace(/[^a-z0-9]/g, '');
}

/** Splits "Tarneit VIC 3029" into the name and the postcode. */
export function readSearch(typed: string): { name: string; postcode: string } {
  return {
    name: simplify(typed.replace(/\d+/g, ' ').replace(/\bvic(toria)?\b/gi, ' ')),
    postcode: typed.match(/\d+/)?.[0] ?? ''
  };
}

const names = (suburb: Suburb) => [suburb.name, ...suburb.alias ? [suburb.alias] : []];

/** The suburb with exactly this name, under the name that was typed. */
export function suburbNamed(list: Suburb[], name: string): Suburb | undefined {
  for (const suburb of list) {
    const known = names(suburb).find(option => simplify(option) === name);
    if (known) return { ...suburb, name: known };
  }
  return undefined;
}

/** Suburbs that fit what has been typed so far: a postcode, or the start of any word in the name. Best matches first. */
export function matchingSuburbs(list: Suburb[], typed: string): Suburb[] {
  const { name, postcode } = readSearch(typed);
  if (!name) return postcode ? list.filter(suburb => suburb.postcodes.some(code => code.startsWith(postcode))) : [];
  const startsAt = (suburb: Suburb) => Math.min(...names(suburb).map(option => {
    const words = option.split(' ');
    const at = words.findIndex((_, index) => simplify(words.slice(index).join(' ')).startsWith(name));
    return at < 0 ? Infinity : at;
  }));
  return list.map(suburb => ({ suburb, at: startsAt(suburb) }))
    .filter(({ suburb, at }) => at < Infinity && suburb.postcodes.some(code => code.startsWith(postcode)))
    .sort((a, b) => a.at - b.at)
    .map(({ suburb }) => suburb);
}
