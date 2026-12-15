import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Meta, Title } from '@angular/platform-browser';
import { serviceAreas, ServiceArea } from './locations.data';

@Component({
  selector: 'app-location-page',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './location-page.component.html',
  styleUrl: './locations.component.scss'
})
export class LocationPageComponent {
  area?: ServiceArea;
  nearbyAreas: ServiceArea[] = [];
  readonly services = [
    { title: 'Ant control', text: 'Targeted treatments for ants entering kitchens, bathrooms, gardens and outdoor entertaining areas.', path: '/services/ant-control' },
    { title: 'Cockroach control', text: 'Inspection and treatment of cockroach activity in kitchens, appliances and concealed hiding places.', path: '/services/cockroach-control' },
    { title: 'Spider control', text: 'Manage spider activity around homes, garages, sheds and outdoor areas.', path: '/services/spider-control' },
    { title: 'Rat and mouse control', text: 'Rodent management, including inspection of potential entry points and nesting areas.', path: '/services/rodent-control' },
    { title: 'Termite inspections', text: 'Inspect accessible areas for signs of termite activity and conditions that may increase risk.', path: '/services/termite-inspections' },
    { title: 'Bed bug treatment', text: 'Assessment and targeted treatment for bed bug activity in bedrooms and affected furniture.', path: '/services/bed-bug-control' },
    { title: 'Termite treatment', text: 'Treatment recommendations based on the termite activity, building and inspection findings.', path: '/services/termite-treatment' },
    { title: 'Termite prevention', text: 'Explore preventative termite management solutions suited to the property and construction.', path: '/services/termite-prevention' },
    { title: 'Carpet beetle control', text: 'Identify activity affecting carpets, natural fibres, clothing and stored fabrics.', path: '/services/carpet-beetle-control' },
    { title: 'Flea and tick control', text: 'Treatment options for affected indoor and outdoor areas, with preparation and aftercare advice.', path: '/services/flea-control' },
    { title: 'Silverfish control', text: 'Manage silverfish activity in bathrooms, cupboards, storage areas and other sheltered spaces.', path: '/services/silverfish-control' },
    { title: 'Wasp removal', text: 'Arrange an assessment of suspected wasp activity and discuss suitable removal options.', path: '/services/wasp-control' },
    { title: 'End-of-lease pest control', text: 'Discuss rental agreement requirements and arrange an appropriate pest treatment before moving out.', path: '/services/end-of-lease-pest-control' }
  ];
  readonly propertyTypes = [
    { title: 'Residential pest control', text: 'Targeted pest management for homeowners, renters and property managers.', bullets: ['Houses and townhouses', 'Rental properties', 'Newly built and established homes'] },
    { title: 'Commercial pest control', text: 'Discuss one-off pest problems or ongoing pest management that considers your operating requirements.', bullets: ['Restaurants and cafés', 'Offices and retail stores', 'Warehouses', 'Schools and childcare facilities'] }
  ];
  readonly reasons = [
    ['Targeted treatment solutions', 'Treatment matched to the pest and property.'],
    ['Transparent pricing', 'Understand the scope and price before work begins.'],
    ['Flexible appointments', 'Discuss an appointment that suits your requirements.'],
    ['Practical prevention advice', 'Know what to expect after treatment and how to reduce recurrence.'],
    ['Residential and commercial services', 'Solutions suited to homes, rental properties and businesses.'],
    ['Insured pest control services', 'A1 carries insurance for its pest control business.'],
    ['Professional technicians', 'Our technicians take a professional, methodical approach to pest identification and treatment.'],
    ['Clear safety instructions', 'We explain treatment preparation, precautions and re-entry requirements before work begins.'],
    ['Ongoing pest management', 'Discuss scheduled pest management suited to your property and business requirements.']
  ];
  faqs: { question: string; answer: string }[] = [];

  constructor(route: ActivatedRoute, title: Title, meta: Meta) {
    route.paramMap.subscribe(params => {
      const slug = params.get('slug') ?? '';
      this.area = serviceAreas.find(item => item.slug === slug);
      if (this.area) {
        this.nearbyAreas = serviceAreas.filter(item => item.region === this.area!.region && item.slug !== slug);
        this.faqs = [
          { question: `Do you offer same-day pest control in ${this.area.name}?`, answer: 'Same-day appointments may be available, depending on technician availability and treatment requirements.' },
          { question: 'Do I need to leave my property during treatment?', answer: 'This depends on the treatment method. We explain any preparation and safety requirements before treatment.' },
          { question: this.area.localQuestion, answer: this.area.localAnswer },
          { question: 'Do you provide ongoing commercial pest control?', answer: 'Yes. Treatment schedules can be arranged according to your business requirements.' },
          { question: 'How long does a residential pest control treatment take?', answer: 'A standard residential general pest treatment typically takes approximately 45 minutes to one hour. The exact duration depends on the property size, pest activity, accessibility and treatment requirements. Specialist treatments may take longer.' }
        ];
        title.setTitle(`Pest Control ${this.area.name} from $180 | A1 Pest Control`);
        meta.updateTag({ name: 'description', content: `Professional pest and termite control solutions for ${this.area.name} homes, rental properties and commercial premises. Request a quote and confirm service availability.` });
      } else {
        this.nearbyAreas = [];
        title.setTitle('Service area | A1 Termite & Pest Control');
        meta.updateTag({ name: 'description', content: 'Contact A1 Termite & Pest Control to check service availability across Melbourne.' });
      }
    });
  }
}
