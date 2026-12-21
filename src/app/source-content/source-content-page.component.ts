import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Meta, Title } from '@angular/platform-browser';
import { SourcePageData, sourcePages } from './source-pages.data';
import { areaList, serviceAreaGroups } from '../locations/area-list';
import { sendContactEnquiry } from '../contact-enquiry';

@Component({
  selector: 'app-source-content-page',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './source-content-page.component.html',
  styleUrl: './source-content-page.component.scss'
})
export class SourceContentPageComponent {
  page?: SourcePageData;
  relatedLinks: { label: string; path: string }[] = [];
  form = { name: '', phone: '', email: '', suburb: '', service: '', propertyType: '', details: '' };
  submissionAttempted = false;
  submitted = false;
  isSubmitting = false;
  errorMessage = '';
  readonly locationGroups = serviceAreaGroups.map(region => ({
    region,
    areas: areaList.filter(area => area.region === region && area.slug !== 'caroline-springs')
  }));
  readonly pestOptions = [
    ...sourcePages.filter(page => page.pageNumber >= 3 && page.pageNumber <= 25).map(page => page.sourceLabel),
    'Suspected termites', 'Other / Not sure'
  ];

  constructor(route: ActivatedRoute, title: Title, meta: Meta) {
    route.paramMap.subscribe(params => {
      const slug = params.get('slug') ?? 'home';
      this.page = sourcePages.find(item => item.slug === slug || item.slug === `${slug}/`);
      this.relatedLinks = this.page ? this.getRelatedLinks(this.page.pageNumber) : [];
      title.setTitle(this.page?.seoTitle || 'A1 Termite & Pest Control | Melbourne');
      meta.updateTag({ name: 'description', content: this.page?.metaDescription || 'Pest control and termite services across metropolitan Melbourne.' });
      this.submitted = false;
      this.submissionAttempted = false;
      this.form.service = this.hasQuoteForm ? this.page!.sourceLabel : '';
    });
  }

  get hasQuoteForm(): boolean {
    return !!this.page && this.page.pageNumber >= 3 && this.page.pageNumber <= 25;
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
        message: [`Service: ${this.form.service}`, `Suburb: ${this.form.suburb}`,
          this.form.propertyType ? `Property type: ${this.form.propertyType}` : '', this.form.details].filter(Boolean).join('\n')
      });
      quoteForm.resetForm();
      this.submissionAttempted = false;
      this.submitted = true;
    } catch {
      this.errorMessage = 'Unable to submit your enquiry. Please try again.';
    } finally {
      this.isSubmitting = false;
    }
  }

  private getRelatedLinks(pageNumber: number): { label: string; path: string }[] {
    const links: Record<number, { label: string; path: string }[]> = {
      2: [{ label: 'General pest control', path: '/services/general-pest-control' }, { label: 'Commercial pest control', path: '/services/commercial-pest-control' }, { label: 'Termite inspections', path: '/services/termite-inspections' }],
      3: [{ label: 'Ant control', path: '/services/ant-control' }, { label: 'Cockroach control', path: '/services/cockroach-control' }, { label: 'Rodent control', path: '/services/rodent-control' }, { label: 'Residential services', path: '/services/residential-pest-control' }],
      4: [{ label: 'Household pest services', path: '/services' }, { label: 'End-of-lease service', path: '/services/end-of-lease-pest-control' }],
      5: [{ label: 'Rodent control', path: '/services/rodent-control' }, { label: 'Cockroach control', path: '/services/cockroach-control' }, { label: 'Ant control', path: '/services/ant-control' }, { label: 'Contact', path: '/contact' }],
      6: [{ label: 'General pest control', path: '/services/general-pest-control' }, { label: 'Termite inspections', path: '/services/termite-inspections' }],
      7: [{ label: 'Residential pest control', path: '/services/residential-pest-control' }, { label: 'Commercial pest control', path: '/services/commercial-pest-control' }, { label: 'General pest control', path: '/services/general-pest-control' }],
      8: [{ label: 'Residential pest control', path: '/services/residential-pest-control' }, { label: 'Commercial pest control', path: '/services/commercial-pest-control' }],
      9: [{ label: 'General pest control', path: '/services/general-pest-control' }, { label: 'Residential pest control', path: '/services/residential-pest-control' }],
      10: [{ label: 'Residential pest control', path: '/services/residential-pest-control' }, { label: 'Commercial pest control', path: '/services/commercial-pest-control' }, { label: 'Contact', path: '/contact' }],
      11: [{ label: 'End-of-lease treatments', path: '/services/end-of-lease-pest-control' }, { label: 'Residential pest control', path: '/services/residential-pest-control' }],
      12: [{ label: 'Bee management', path: '/services/bee-management' }, { label: 'Contact', path: '/contact' }],
      13: [{ label: 'Wasp control', path: '/services/wasp-control' }, { label: 'Contact', path: '/contact' }],
      14: [{ label: 'Carpet moths', path: '/services/carpet-moth-control' }, { label: 'Carpet beetles', path: '/services/carpet-beetle-control' }, { label: 'General pest control', path: '/services/general-pest-control' }],
      15: [{ label: 'Carpet moths', path: '/services/carpet-moth-control' }, { label: 'Silverfish', path: '/services/silverfish-control' }, { label: 'Residential pest control', path: '/services/residential-pest-control' }],
      16: [{ label: 'Carpet beetles', path: '/services/carpet-beetle-control' }, { label: 'Residential pest control', path: '/services/residential-pest-control' }],
      17: [{ label: 'General pest control', path: '/services/general-pest-control' }, { label: 'Service areas', path: '/service-areas' }],
      18: [{ label: 'Ant control', path: '/services/ant-control' }, { label: 'Contact', path: '/contact' }],
      19: [{ label: 'Rodent control', path: '/services/rodent-control' }, { label: 'Contact', path: '/contact' }],
      20: [{ label: 'Termite treatment', path: '/services/termite-treatment' }, { label: 'Termite prevention', path: '/services/termite-prevention' }, { label: 'Management systems', path: '/services/termite-barriers' }, { label: 'Pre-purchase inspection', path: '/services/pre-purchase-inspection' }],
      21: [{ label: 'Termite inspections', path: '/services/termite-inspections' }, { label: 'Termite prevention', path: '/services/termite-prevention' }, { label: 'Management systems', path: '/services/termite-barriers' }],
      22: [{ label: 'Termite inspections', path: '/services/termite-inspections' }, { label: 'Termite treatment', path: '/services/termite-treatment' }, { label: 'Management systems', path: '/services/termite-barriers' }],
      23: [{ label: 'Termite inspections', path: '/services/termite-inspections' }, { label: 'Termite prevention', path: '/services/termite-prevention' }],
      24: [{ label: 'Termite inspections', path: '/services/termite-inspections' }, { label: 'Contact', path: '/contact' }],
      25: [{ label: 'Flea and tick control', path: '/services/flea-control' }, { label: 'Residential pest control', path: '/services/residential-pest-control' }, { label: 'Contact', path: '/contact' }],
      26: [{ label: 'Melton', path: '/service-areas/melton' }, { label: 'Caroline Springs', path: '/service-areas/caroline-springs' }, { label: 'Tarneit', path: '/service-areas/tarneit' }, { label: 'Truganina', path: '/service-areas/truganina' }, { label: 'Werribee', path: '/service-areas/werribee' }],
      27: [{ label: 'Contact A1', path: '/contact' }, { label: 'Request a quote', path: '/contact#quote' }]
    };
    return links[pageNumber] ?? [];
  }
}
