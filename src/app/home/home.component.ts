import { InspectionComponent } from './inspection.component';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { areaList } from '../locations/area-list';
import { Meta, Title } from '@angular/platform-browser';

@Component({ selector: 'app-home', changeDetection: ChangeDetectionStrategy.OnPush, standalone: true, imports: [InspectionComponent, CommonModule, RouterLink, FormsModule], templateUrl: './home.component.html', styleUrl: './home.component.scss' })
export class HomeComponent {
  areas = areaList;
  suburbQuery = '';
  suburbResult?: { areaName?: string; slug?: string; query: string };
  form = { name: '', phone: '', email: '', pest: '', suburb: '', propertyType: '', message: '' };
  submissionAttempted = false;
  submitted = false;
  constructor(title: Title, meta: Meta) {
    title.setTitle('Pest Control Melbourne | A1 Termite & Pest Control');
    meta.updateTag({ name: 'description', content: 'Licensed and insured pest control across Melbourne. Residential and commercial treatments from $180, termite inspections and flexible appointments. Get a free quote.' });
  }
  submitQuote(quoteForm: NgForm): void {
    this.submissionAttempted = true;
    if (quoteForm.invalid) {
      quoteForm.control.markAllAsTouched();
      return;
    }
    this.submitted = true;
  }

  checkSuburb(): void {
    const query = this.suburbQuery.trim();
    if (!query) {
      this.suburbResult = undefined;
      return;
    }

    const normalizedQuery = this.normalizeSuburb(query);
    const area = this.areas.find(item => this.normalizeSuburb(item.name) === normalizedQuery);
    this.suburbResult = area ? { areaName: area.name, slug: area.slug, query } : { query };
  }

  private normalizeSuburb(value: string): string {
    return value.toLocaleLowerCase().replace(/[^a-z0-9]/g, '');
  }
}
