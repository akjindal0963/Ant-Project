import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CoverageMapComponent } from '../page-content/coverage-map.component';
import { QuoteContent } from '../page-content/page-content.model';
import { QuoteSectionComponent } from '../page-content/quote-section.component';
import { serviceCount } from '../page-content/service-categories';
import { RichTextComponent } from '../page-content/rich-text.component';
import { ServiceAreaLinksComponent } from '../page-content/service-area-links.component';
import { SuburbCheckerComponent } from '../page-content/suburb-checker.component';
import { PageHeadService } from '../page-head.service';
import { LocationCard, LocationFaq, localServices, serviceAreas, ServiceArea, settings } from './locations.data';

type LocalService = { slug: string; title: string; text: string; path: string };

@Component({
  selector: 'app-location-page',
  standalone: true,
  imports: [RouterLink, CoverageMapComponent, QuoteSectionComponent, RichTextComponent, ServiceAreaLinksComponent, SuburbCheckerComponent],
  templateUrl: './location-page.component.html',
  styleUrl: './location-page.component.scss'
})
export class LocationPageComponent {
  readonly serviceCount = serviceCount;
  area?: ServiceArea;
  intro: string[] = [];
  risks: LocationCard[] = [];
  /** The suburb's priority treatments first, then everything else, in one grid. */
  services: LocalService[] = [];
  nearbyAreas: ServiceArea[] = [];
  faqs: LocationFaq[] = [];
  quote?: QuoteContent;

  readonly expectations = [
    ['Clear upfront quotes', 'We discuss your pest problem, property and proposed treatment scope before you decide to proceed.'],
    ['Property-specific treatment', 'Recommendations consider the pest activity, building and access requirements.'],
    ['Preparation and aftercare', 'Discuss precautions for children, pets and sensitive areas, and practical prevention advice.']
  ];
  readonly propertyTypes = [
    { title: 'Residential pest control', text: 'Targeted pest management for homeowners, renters and property managers.', bullets: ['Houses and townhouses', 'Rental properties', 'Newly built and established homes'], action: 'Request a residential quote' },
    { title: 'Commercial pest control', text: 'Discuss one-off pest problems or ongoing pest management that considers your operating requirements.', bullets: ['Restaurants and cafes', 'Offices and retail stores', 'Warehouses', 'Schools and childcare facilities'], action: 'Request a commercial quote' }
  ];
  readonly steps = [
    ['Tell us about the pest', 'Share the signs you have noticed, property type and any access or safety concerns.'],
    ['Assess the property', 'Assess relevant accessible areas and discuss pest activity, entry points and treatment options.'],
    ['Confirm the scope and quote', 'Discuss proposed treatment, preparation, precautions and price before work begins.'],
    ['Treatment and prevention', 'Carry out the agreed treatment and explain aftercare, prevention and recommended follow-up.']
  ];
  readonly reasons = [
    ['Targeted pest treatments', 'Treatment matched to your pest problem and property.'],
    ['Upfront pricing', 'Understand the treatment scope and price before work begins.'],
    ['Flexible appointments', 'Same-day and weekend options, subject to availability.'],
    ['Prevention & follow-up support', 'Advice to reduce recurrence and discuss next steps where required.'],
    ['Residential and commercial services', 'Solutions suited to homes, rental properties and businesses.'],
    ['Insurance documentation', 'Ask about applicable insurance documentation before booking.'],
    ['Licensed local technicians', 'Local pest control with a professional, methodical approach.'],
    ['Clear safety instructions', 'We explain treatment preparation, precautions and re-entry requirements before work begins.'],
    ['Ongoing pest management', 'Discuss scheduled pest management suited to your property and business requirements.']
  ];

  constructor(route: ActivatedRoute, head: PageHeadService) {
    route.paramMap.subscribe(params => {
      this.area = serviceAreas.find(item => item.slug === params.get('slug'));
      if (this.area) {
        this.describe(this.area);
        head.describe(`Pest Control ${this.area.name} from $180 | A1 Pest Control`,
          `Need pest control in ${this.area.name}? A1 provides targeted residential and commercial pest treatments. General pest services from $180. Request a free quote.`);
      } else {
        head.describeMissing('Service area | A1 Termite & Pest Control', 'Contact A1 Termite & Pest Control to check service availability across Melbourne.');
      }
    });
  }

  /** Combines what is written for the suburb with what similar suburbs share. */
  private describe(area: ServiceArea): void {
    const { name } = area;
    const setting = settings[area.setting];
    this.intro = area.intro ?? [
      `Whether you manage ${area.properties} in ${name}, pest activity depends on how the property is built, maintained and used. A1 Termite & Pest Control provides targeted pest management for residential and commercial properties in the area.`,
      `${area.risk.text} We assess accessible pest activity and potential entry points to recommend a suitable treatment for your property.`
    ];
    this.risks = [area.risk, ...setting.risks];
    this.nearbyAreas = area.nearby.map(slug => serviceAreas.find(item => item.slug === slug)!);

    const services = localServices.map(({ slug, title, text, local }) => ({
      slug, text, path: '/services/' + slug, title: local ? `${title} in ${name}` : title
    }));
    const first = ['general-pest-control', ...setting.services];
    this.services = [
      ...first.map(slug => services.find(service => service.slug === slug)!),
      ...services.filter(service => !first.includes(service.slug))
    ];

    this.faqs = [
      { question: `Do you offer same-day pest control in ${name}?`, answer: 'Same-day appointments may be available, depending on technician availability and treatment requirements.' },
      { question: 'Do I need to leave my property during treatment?', answer: 'This depends on the treatment method. We explain any preparation and safety requirements before treatment.' },
      area.question,
      { question: 'Do you provide ongoing commercial pest control?', answer: 'Yes. Treatment schedules can be arranged according to your business requirements.' },
      { question: 'How long does a residential pest control treatment take?', answer: 'A standard residential general pest treatment typically takes approximately 45 minutes to one hour. The exact duration depends on the property size, pest activity, accessibility and treatment requirements. Specialist treatments may take longer.' },
      ...area.faqs ?? [
        { question: 'What is included in the $180 starting price?', answer: 'Services start from $180, except termite and commercial work, which are by free quote. Note: Final prices will depend on the type of treatment, level of infestation, and size of the property.' },
        { question: `What if I suspect termite activity in ${name}?`, answer: 'Avoid disturbing suspected activity and arrange an appropriate inspection. See our [termite inspection service](/services/termite-inspections).' },
        { question: 'What if I have children or pets at the property?', answer: 'Tell us about children, pets, aquariums and other concerns before booking. Follow the treatment-specific precautions and re-entry instructions provided.' },
        { question: 'How often should pest control be arranged?', answer: 'The appropriate frequency depends on building conditions, pest activity, previous treatment and site use. Discuss a suitable schedule with us.' }
      ],
      setting.question
    ];
    this.quote = {
      title: 'Ready to take care of your pest problem?',
      text: [`Get professional advice and a personalised pest control quote for your ${name} home or business.`],
      formTitle: 'Get your free pest control quote',
      formText: 'Select your pest problem and leave your details. We will discuss the next step.',
      formPrivacy: 'Read our [privacy policy](/privacy-policy).'
    };
  }
}
