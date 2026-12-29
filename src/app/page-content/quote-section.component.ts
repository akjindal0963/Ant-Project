import { ChangeDetectionStrategy, ChangeDetectorRef, Component, Input } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { enquiryProblem, sendContactEnquiry } from '../contact-enquiry';
import { offersPrePurchase, offersTermiteBarriers } from '../hidden-services';
import { QuoteContent } from './page-content.model';
import { RichTextComponent } from './rich-text.component';

export const serviceOptions = [
  'General Pest Control', 'Residential Pest Control', 'Commercial Pest Control', 'Ant Control', 'Cockroach Control',
  'Rodent Control', 'Spider Control', 'Bed Bug Treatment', 'Flea & Tick Control', 'Wasp Control', 'Bee Management',
  'Silverfish Control', 'Carpet Beetle Control', 'Carpet Moth Control', 'Millipede Control', 'Mealybug Management', 'Possum Management',
  'Termite Inspections', 'Termite Treatments', 'Termite Prevention',
  ...(offersTermiteBarriers ? ['Termite Management Systems'] : []),
  ...(offersPrePurchase ? ['Pre-purchase Timber Pest Inspections'] : []), 'End-of-Lease Pest Control', 'Suspected termites', 'Other / Not sure'
];

/** Closing invitation with the quote form, shared by service, location and information pages. */
@Component({
  selector: 'app-quote-section',
  standalone: true,
  imports: [FormsModule, RichTextComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './quote-section.component.html',
  styleUrl: './quote-section.component.scss'
})
export class QuoteSectionComponent {
  /** Suburb filled in for visitors who come from a location page. They add the street. */
  @Input() set suburb(value: string | undefined) {
    this.form.address = value ?? '';
  }

  @Input({ required: true }) set content(value: QuoteContent) {
    this.quote = value;
    this.form.service = value.service ?? '';
    this.submitted = false;
    this.submissionAttempted = false;
  }

  quote!: QuoteContent;
  readonly serviceOptions = serviceOptions;
  form = { name: '', phone: '', email: '', address: '', service: '', propertyType: '', details: '' };
  submissionAttempted = false;
  submitted = false;
  isSubmitting = false;
  errorMessage = '';

  constructor(private readonly changeDetector: ChangeDetectorRef) {}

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
        message: [`Service: ${this.form.service}`, `Address of site: ${this.form.address}`,
          this.form.propertyType ? `Property type: ${this.form.propertyType}` : '', this.form.details].filter(Boolean).join('\n')
      });
      quoteForm.resetForm({ service: this.quote.service ?? '', propertyType: '' });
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
