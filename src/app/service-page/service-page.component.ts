import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Meta, Title } from '@angular/platform-browser';
import { servicePages, ServicePageData } from './service-pages.data';

@Component({
  selector: 'app-service-page',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './service-page.component.html',
  styleUrl: './service-page.component.scss'
})
export class ServicePageComponent {
  service?: ServicePageData;
  form = { name: '', phone: '', email: '', message: '' };
  submissionAttempted = false;
  submitted = false;

  constructor(route: ActivatedRoute, title: Title, meta: Meta) {
    route.paramMap.subscribe(params => {
      this.service = servicePages.find(page => page.slug === params.get('slug'));
      title.setTitle(this.service ? `${this.service.title} | A1 Termite & Pest Control` : 'Service not found | A1 Termite & Pest Control');
      meta.updateTag({ name: 'description', content: this.service ? `${this.service.summary} Contact A1 Termite & Pest Control to discuss service availability and request a quote.` : 'Explore pest and termite services from A1 Termite & Pest Control in Melbourne.' });
      this.form.message = this.service ? `I am interested in ${this.service.title.toLowerCase()}. ` : '';
      this.submissionAttempted = false;
      this.submitted = false;
    });
  }

  submitQuote(quoteForm: NgForm): void {
    this.submissionAttempted = true;
    if (quoteForm.invalid) {
      quoteForm.control.markAllAsTouched();
      return;
    }
    this.submitted = true;
  }
}
