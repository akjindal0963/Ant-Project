import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Meta, Title } from '@angular/platform-browser';

@Component({ selector: 'app-ant-page', standalone: true, imports: [CommonModule, FormsModule, RouterLink], templateUrl: './ant-page.component.html', styleUrl: './ant-page.component.scss' })
export class AntPageComponent {
  form = { name: '', phone: '', email: '', message: '', property: '', pest: '', address: '' };
  coverageSuburb = '';
  coverageResult = '';
  submissionAttempted = false;
  submitted = false;
  reasons = [
    { title: 'Food contamination', body: 'Ants can travel through waste areas and outdoor surfaces before entering kitchens and food preparation areas.' },
    { title: 'Expanding colonies', body: 'Some species establish multiple interconnected nests throughout a property.' },
    { title: 'Hidden infestations', body: 'Colonies can develop behind cupboards, inside wall cavities and beneath paving.' },
    { title: 'Electrical & appliance problems', body: 'Certain species can nest around electrical components and contribute to equipment faults.' },
    { title: 'Bites & stings', body: 'Some outdoor species can bite or deliver painful stings when disturbed.' },
    { title: 'Business hygiene concerns', body: 'Ants in food-handling premises can create hygiene problems and affect customer confidence.' }
  ];
  methods = [
    { title: 'Professional gel baiting', body: 'Foraging ants collect suitable bait and can transfer it to other members of the colony. Bait selection depends on species and feeding preferences.' },
    { title: 'Residual & external perimeter treatments', body: 'Targeted applications around suitable travel routes, external walls and entry points help manage ants moving into and around buildings.' },
    { title: 'Specialised dust treatments', body: 'Professional dust formulations may be used for concealed infestations where product directions and site conditions permit.' },
    { title: 'Direct nest treatments', body: 'Accessible nests around gardens, lawns, paving and foundations can be assessed for direct treatment.' },
    { title: 'Integrated pest management', body: 'Monitoring, targeted treatment, hygiene, moisture management and entry prevention work together to reduce recurring activity.' }
  ];
  process = [
    { title: 'Detailed property inspection', body: 'Inspect kitchens, bathrooms, pantries, outdoor areas and affected parts of your property.' },
    { title: 'Ant species identification', body: 'Identify the likely ant species to understand its feeding habits, nesting behaviour and treatment requirements.' },
    { title: 'Locate the source', body: 'Investigate nesting sites, established ant trails, entry points and conditions attracting ants.' },
    { title: 'Customised treatment plan', body: 'Select the treatment methods and confirm the areas covered and pricing before work begins.' },
    { title: 'Internal ant treatment', body: 'Carry out professional baiting and targeted treatments in affected indoor areas.' },
    { title: 'External & nest treatment', body: 'Treat accessible nests, external activity and entry points where required.' },
    { title: 'Prevention & aftercare', body: 'Provide practical advice on food storage, moisture control, cleaning and reducing future infestations.' },
    { title: 'Follow-up support', body: 'Assess whether further monitoring or treatment is required and explain the next steps.' }
  ];
  species = [
    { title: 'Black house ants', body: 'Black house ants are small, dark-coloured ants commonly found around kitchens, pantries, bathrooms and outdoor areas. They are often attracted to sweet foods and can enter through narrow gaps around doors, windows and walls.' },
    { title: 'Coastal brown ants', body: 'Coastal brown ants are small brown ants commonly found in gardens, lawns, soil and beneath paving. They can create small soil mounds around nesting areas and often prefer protein-rich or greasy food sources.' },
    { title: 'Argentine ants', body: 'Argentine ants are small brown ants that can form large, interconnected colonies with multiple queens. They can establish extensive trails through gardens and around buildings, making recurring infestations more challenging to manage.' },
    { title: 'White-footed house ants', body: 'White-footed house ants are dark ants with pale-coloured feet. They can be found around vegetation and moist outdoor environments and may enter buildings in search of food and water.' },
    { title: 'Singapore ants', body: 'Singapore ants are small, yellowish-brown ants that can establish nests in sheltered areas, including building cavities and electrical equipment. Their nesting activity can contribute to electrical faults and equipment damage.' },
    { title: "Pharaoh's ants", body: "Pharaoh's ants are very small, yellowish-brown ants that can establish colonies within warm buildings, including wall cavities and other concealed spaces. Their colonies can contain multiple queens, and unsuitable spraying can cause colonies to fragment and spread. Correct identification and targeted baiting are particularly important when managing this species." }
  ];
  signs = [
    'Regular trails across kitchen benches or floors', 'Ants around sinks, taps, pet food or rubbish bins',
    'Ants entering through windows, doors or wall cracks', 'Small piles of excavated soil around paving',
    'Recurring activity behind cupboards or appliances', 'Winged ants emerging indoors',
    'Repeated infestations despite household spraying'
  ];
  locations = [
    { title: 'Western suburbs', places: ['Werribee', 'Tarneit', 'Truganina', 'Point Cook', 'Hoppers Crossing', 'Sunshine', 'Melton'] },
    { title: 'Northern suburbs', places: ['Craigieburn', 'Epping', 'Reservoir', 'Bundoora', 'Preston', 'Thomastown', 'South Morang'] },
    { title: 'Eastern suburbs', places: ['Box Hill', 'Doncaster', 'Ringwood', 'Blackburn', 'Glen Waverley', 'Bayswater'] },
    { title: 'South-eastern suburbs', places: ['Dandenong', 'Clayton', 'Cranbourne', 'Berwick', 'Pakenham', 'Frankston'] },
    { title: 'Inner Melbourne', places: ['Melbourne CBD', 'Richmond', 'Carlton', 'Brunswick', 'Southbank', 'Port Melbourne'] }
  ];
  otherServices = [
    { slug: 'bed-bug-control', title: 'Bed Bug Control', summary: 'Targeted treatments for bed bugs in bedrooms, mattresses and common hiding places.', price: 'From $180' },
    { slug: 'bee-management', title: 'Bee Removal', summary: 'Assessment of bee activity and suitable removal or relocation options.', price: 'Specialist enquiry · minimum $180 if service confirmed' },
    { slug: 'carpet-beetle-control', title: 'Carpet Beetle Control', summary: 'Targeted control of carpet beetles affecting carpets, clothing and furnishings.', price: 'From $180' },
    { slug: 'cockroach-control', title: 'Cockroach Control', summary: 'Treatments targeting cockroach activity in kitchens, bathrooms and hidden breeding areas.', price: 'From $180' },
    { slug: 'end-of-lease-pest-control', title: 'End of Lease Pest Control', summary: 'Pest treatments for rental properties to help meet end-of-lease requirements.', price: 'From $180' },
    { slug: 'flea-control', title: 'Flea & Tick Control', summary: 'Targeted treatments for flea and tick activity in and around your property.', price: 'From $180' },
    { slug: 'mealybug-control', title: 'Mealybug Control', summary: 'Specialist assessment of mealybug infestations affecting plants and surrounding areas.', price: 'Specialist enquiry · minimum $180 if service confirmed' },
    { slug: 'possum-management', title: 'Possum Management', summary: 'Assessment of possum activity and lawful management options for your property.', price: 'Specialist enquiry · minimum $180 if service confirmed' },
    { slug: 'rodent-control', title: 'Rat & Mouse Control', summary: 'Rat and mouse control targeting activity, entry points and nesting areas.', price: 'From $180' },
    { slug: 'silverfish-control', title: 'Silverfish Control', summary: 'Targeted treatments for silverfish affecting books, clothing and household storage areas.', price: 'From $180' },
    { slug: 'spider-control', title: 'Spider Control', summary: 'Indoor and outdoor treatments targeting common spider activity around your property.', price: 'From $180' },
    { slug: 'termite-inspections', title: 'Termite Inspection', summary: 'Inspection for signs of termite activity, damage and conditions that increase risk.', price: 'From $180' },
    { slug: 'termite-prevention', title: 'Termite Prevention', summary: 'Preventative termite management options to help protect your property.', price: 'From $180' },
    { slug: 'termite-treatment', title: 'Termite Treatment', summary: 'Targeted treatment options based on identified termite activity and site conditions.', price: 'From $180' },
    { slug: 'wasp-control', title: 'Wasp Removal', summary: 'Targeted assessment and treatment of wasp nests around homes and businesses.', price: 'From $180' },
    { slug: '', title: 'All pest control services', summary: 'Explore our range of residential and commercial pest control solutions across Melbourne.', price: '' }
  ];
  faqs = [
    { question: 'How much does ant control cost in Melbourne?', answer: 'Selected general pest treatments start from $180. Dedicated ant treatment prices depend on property size, species, severity and treatment requirements.' },
    { question: 'How quickly can you attend my property?', answer: '' },
    { question: 'Will one ant treatment eliminate the infestation?', answer: '' },
    { question: 'Are treatments suitable around children and pets?', answer: '' },
    { question: 'Why do I still see ants after gel baiting?', answer: '' },
    { question: 'Do you treat indoors and outdoors?', answer: '' },
    { question: 'How long does an ant treatment take?', answer: '' },
    { question: 'What if ants return after treatment?', answer: '' },
    { question: 'Do you treat restaurants and businesses?', answer: '' },
    { question: 'Can I combine ant control with other treatments?', answer: '' }
  ];
  constructor(title: Title, meta: Meta) {
    title.setTitle('Ant Pest Control Melbourne | Ant Treatment | A1');
    meta.updateTag({ name: 'description', content: 'Professional ant control across Melbourne. Targeted inspection and treatment for indoor and outdoor ant problems. Request a clear quote from A1.' });
  }
  scrollToQuote(event: Event): void {
    event.preventDefault();
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    document.getElementById('ant-quote')?.scrollIntoView({ behavior, block: 'start' });
    history.replaceState(null, '', '#ant-quote');
  }
  submitQuote(quoteForm: NgForm): void {
    this.submissionAttempted = true;
    if (quoteForm.invalid) {
      quoteForm.control.markAllAsTouched();
      return;
    }
    this.submitted = true;
  }
  checkCoverage(): void {
    const suburb = this.coverageSuburb.trim();
    this.coverageResult = suburb
      ? `Contact us with your ${suburb} address and we will confirm service availability.`
      : 'Enter a suburb to check service availability.';
  }
}
