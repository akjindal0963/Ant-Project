import { InspectionComponent } from './inspection.component';
import { ChangeDetectionStrategy, ChangeDetectorRef, Component } from '@angular/core';
import { licenceNumber } from '../business-details';
import { CertificationsComponent } from '../certifications/certifications.component';
import { enquiryProblem, sendContactEnquiry } from '../contact-enquiry';
import { FormsModule, NgForm } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { SuburbCheckerComponent } from '../page-content/suburb-checker.component';
import { ReviewsComponent } from '../reviews/reviews.component';
import { showReviews } from '../hidden-services';
import { PageHeadService } from '../page-head.service';
import { isHidden, offersPrePurchase, offersTermiteBarriers } from '../hidden-services';
import { serviceOptions } from '../page-content/quote-section.component';

@Component({ selector: 'app-home', changeDetection: ChangeDetectionStrategy.OnPush, standalone: true, imports: [InspectionComponent, CertificationsComponent, RouterLink, FormsModule, SuburbCheckerComponent, ReviewsComponent], templateUrl: './home.component.html', styleUrl: './home.component.scss' })
export class HomeComponent {
  readonly showReviews = showReviews;
  readonly offersPrePurchase = offersPrePurchase;
  readonly offersTermiteBarriers = offersTermiteBarriers;
  readonly services = [
    { slug: 'general-pest-control', title: 'General pest control', text: 'Treat common household pests with a service matched to your property and pest activity.' },
    { slug: 'ant-control', title: 'Ant control', text: 'Target persistent ant trails, nesting areas and entry points rather than just the ants you see.' },
    { slug: 'cockroach-control', title: 'Cockroach control', text: 'Address cockroaches in kitchens, bathrooms and concealed breeding areas.' },
    { slug: 'rodent-control', title: 'Rat & mouse control', text: 'Identify rodent activity, entry points and the right control approach for your property.' },
    { slug: 'termite-inspections', title: 'Termite inspections', text: 'Investigate termite activity and identify conditions that could put your property at risk.' },
    { slug: 'spider-control', title: 'Spider control', text: 'Manage unwanted spiders and recurring webs around your home or business.' },
    { slug: 'bed-bug-control', title: 'Bed bug control', text: 'Assess likely harbourage areas and develop a targeted treatment plan.' },
    { slug: 'end-of-lease-pest-control', title: 'End-of-lease pest control', text: 'Arrange the agreed pest treatment before handing back your rental property.' },
    { slug: 'termite-treatment', title: 'Termite treatment', text: 'Assessment and treatment planning for suspected or confirmed active termites.' },
    { slug: 'termite-prevention', title: 'Termite prevention', text: 'Explore property-specific termite management systems, maintenance and risk reduction.' },
    { slug: 'pre-purchase-inspection', title: 'Pre-purchase timber pest inspection', text: 'Discuss inspection scope, access, reporting and limitations before buying a property.' },
    { slug: 'carpet-beetle-control', title: 'Carpet beetle control', text: 'Identify larvae and sources affecting carpets, wool, stored clothing and furnishings.' },
    { slug: 'carpet-moth-control', title: 'Carpet moth control', text: 'Assess textile moth activity around rugs, carpets, wardrobes and stored clothing.' },
    { slug: 'flea-control', title: 'Flea & tick control', text: 'Environmental flea treatment enquiries and suitable assessment of tick activity.' },
    { slug: 'silverfish-control', title: 'Silverfish control', text: 'Targeted management of silverfish affecting stored paper, clothing and sheltered areas.' },
    { slug: 'bee-management', title: 'Bee management', text: 'Bee identification, swarm and hive management.' },
    { slug: 'mealybug-control', title: 'Mealybug management', text: 'Assessment and treatment of affected plants.' },
    { slug: 'millipede-control', title: 'Millipede control', text: 'Identify moisture, shelter and building entry conditions contributing to recurring millipedes.' },
    { slug: 'possum-management', title: 'Possum management', text: 'Discuss roof activity and lawful, humane management options.' },
    { slug: 'wasp-control', title: 'Wasp management', text: 'Assessment of suspected wasp nests, safe access and suitable treatment options.' }
  ].filter(service => !isHidden(service.slug));
  readonly benefits = [
    ['Licensed local technicians', 'Work with a Melbourne pest control business that understands local properties and common pest problems.'],
    ['Fast response when you need it', 'Ask about the earliest available appointment, including same-day, emergency and weekend services.'],
    ['Treatment tailored to your property', 'We investigate the source of pest activity and select a treatment designed for the problem.'],
    ['No surprises with pricing', 'Receive an upfront quote, with the scope and any additional visits discussed before work starts.'],
    ['Consideration for your household', 'We discuss preparation and precautions for children, pets, occupants and sensitive areas.'],
    ['Practical prevention and aftercare', 'We explain what to expect after treatment and offer advice to reduce recurring activity.']
  ];
  readonly licenceNumber = licenceNumber;
  readonly industries = [
    { title: 'Restaurants & cafés', path: '/services/commercial-restaurant-pest-control', text: 'Help protect food preparation areas, kitchens and storage from pest activity. Discuss scheduled inspections, targeted treatments and service timing around trading hours.' },
    { title: 'Warehouses & logistics', path: '/services/commercial-warehouse-pest-control', text: 'Manage pest activity around stock, loading docks, storage areas and access points, with monitoring and reporting suited to your site.' },
    { title: 'Childcare centres', path: '/services/commercial-childcare-pest-control', text: 'Plan pest control around children, educators, occupancy and sensitive areas. Arrange service timing and preparation to suit your centre.' },
    { title: 'Schools & education', path: '/services/commercial-school-pest-control', text: 'Support the management of classrooms, amenities, food areas and grounds with a treatment schedule suited to your campus and school calendar.' },
    { title: 'Offices & retail', path: '/services/commercial-office-retail-pest-control', text: 'Address recurring pest activity in shared workplaces, customer areas, staff kitchens and storage spaces while planning around business hours.' },
    { title: 'Property managers & strata', path: '/services/commercial-property-manager-pest-control', text: 'Coordinate pest inspections and treatments across rental properties, common areas and managed buildings, with clear communication about access and scope.' },
    { title: 'Hotels & accommodation', path: '/services/commercial-hotel-pest-control', text: 'Manage pest concerns in guest rooms, shared areas and service zones. Discuss prompt response and planned visits around occupancy and operations.' },
    { title: 'Food manufacturing', path: '/services/commercial-food-manufacturing-pest-control', text: 'Discuss pest monitoring and treatments suited to production, storage and dispatch areas, with service reporting based on your site requirements.' },
    { title: 'Need pest control for another type of business?', path: '/services/commercial-pest-control', text: 'Tell us about your premises and requirements. We’ll discuss a suitable service plan, whether you need a one-off visit or regular pest management.' }
  ];
  readonly faqs = [
    ['How much will pest control cost?', 'All services start from $180, except termite and commercial work, which are by free quote. Final prices will depend on the type of treatment, level of infestation, and size of the property.'],
    ['Can I book a same-day appointment?', 'Call us to check our earliest availability. Same-day, after-hours and weekend appointments depend on the service and schedule.'],
    ['Do I need more than one visit?', 'Some pest problems need monitoring or a series of visits. We explain the expected approach and whether follow-up visits are included or quoted separately.'],
    ['What about children and pets?', 'Tell us about children, pets and aquariums before your visit. Precautions depend on the treatment and product used. We explain preparation, access restrictions and when treated areas can be used again.'],
    ['Can you work outside business hours?', 'Ask about after-hours or weekend appointments. Availability depends on the service, site access and our schedule.'],
    ['I’m not sure which pest I have. Can you help?', 'Describe what you’ve seen and where it is appearing. Identification may require an inspection before we can recommend a treatment.']
  ];
  readonly serviceOptions = serviceOptions;
  form = { name: '', phone: '', email: '', pest: '', address: '', propertyType: '', message: '' };
  submissionAttempted = false;
  submitted = false;
  isSubmitting = false;
  errorMessage = '';
  constructor(head: PageHeadService, private readonly changeDetector: ChangeDetectorRef) {
    head.describe('Pest Control Melbourne | A1 Termite & Pest Control',
      'Termite and pest services for Melbourne homes and businesses. Clear advice, targeted treatments and free personalised quotes. Call 0406 161 308.');
  }
  async submitQuote(quoteForm: NgForm): Promise<void> {
    this.submissionAttempted = true;
    if (this.isSubmitting) return;
    this.submitted = false;
    this.errorMessage = '';
    if (quoteForm.invalid) {
      quoteForm.control.markAllAsTouched();
      return;
    }
    this.isSubmitting = true;
    try {
      await sendContactEnquiry({
        name: this.form.name, email: this.form.email, phone: this.form.phone,
        message: [`Service: ${this.form.pest}`, `Address of site: ${this.form.address}`,
          this.form.propertyType ? `Property type: ${this.form.propertyType}` : '', this.form.message].filter(Boolean).join('\n')
      });
      quoteForm.resetForm({ pest: '', propertyType: '' });
      this.submissionAttempted = false;
      this.submitted = true;
    } catch (error) {
      this.errorMessage = enquiryProblem(error);
    } finally {
      this.isSubmitting = false;
      this.changeDetector.markForCheck();
    }
  }
}
