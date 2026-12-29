/**
 * Customer reviews shown on the website, newest first.
 *
 * Add only reviews a real customer wrote and agreed to have published, in their own words.
 * Made-up or altered reviews are misleading under Australian Consumer Law.
 * While the list is empty, the section just invites customers to write one.
 *
 * Example:
 * { name: 'First name and initial', suburb: 'Suburb', service: 'Ant control', rating: 5, text: 'Their words.' }
 */
export interface Review {
  name: string;
  suburb: string;
  service: string;
  rating: 1 | 2 | 3 | 4 | 5;
  text: string;
}

export const reviews: Review[] = [];

/** Shown only while developing, so the card design can be seen. The live website never shows these. */
export const sampleReviews: Review[] = [
  { name: 'Sample customer 1', suburb: 'Sample suburb', service: 'Ant control', rating: 5, text: 'Sample review. This is where a customer’s own words will appear, for example how the visit went and what was explained to them.' },
  { name: 'Sample customer 2', suburb: 'Sample suburb', service: 'Cockroach control', rating: 4, text: 'Sample review. A shorter comment looks like this.' },
  { name: 'Sample customer 3', suburb: 'Sample suburb', service: 'Rat & mouse control', rating: 5, text: 'Sample review. A longer comment wraps over several lines, so you can see how cards of different lengths sit beside each other while the names stay lined up at the bottom.' },
  { name: 'Sample customer 4', suburb: 'Sample suburb', service: 'Spider control', rating: 5, text: 'Sample review. A shorter comment looks like this.' },
  { name: 'Sample customer 5', suburb: 'Sample suburb', service: 'Termite inspection', rating: 5, text: 'Sample review. This is where a customer’s own words will appear, for example how the visit went and what was explained to them.' },
  { name: 'Sample customer 6', suburb: 'Sample suburb', service: 'Bed bug control', rating: 3, text: 'Sample review. A longer comment wraps over several lines, so you can see how cards of different lengths sit beside each other while the names stay lined up at the bottom.' },
  { name: 'Sample customer 7', suburb: 'Sample suburb', service: 'General pest control', rating: 5, text: 'Sample review. A shorter comment looks like this.' },
  { name: 'Sample customer 8', suburb: 'Sample suburb', service: 'Wasp management', rating: 4, text: 'Sample review. This is where a customer’s own words will appear, for example how the visit went and what was explained to them.' },
  { name: 'Sample customer 9', suburb: 'Sample suburb', service: 'Flea & tick control', rating: 5, text: 'Sample review. A longer comment wraps over several lines, so you can see how cards of different lengths sit beside each other while the names stay lined up at the bottom.' },
  { name: 'Sample customer 10', suburb: 'Sample suburb', service: 'End-of-lease pest control', rating: 5, text: 'Sample review. This is where a customer’s own words will appear, for example how the visit went and what was explained to them.' }
];
