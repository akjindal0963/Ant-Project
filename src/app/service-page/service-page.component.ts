import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Title } from '@angular/platform-browser';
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
  submitted = false;

  constructor(route: ActivatedRoute, title: Title) {
    route.paramMap.subscribe(params => {
      this.service = servicePages.find(page => page.slug === params.get('slug'));
      title.setTitle(this.service ? `${this.service.title} | A1 Termite & Pest Control` : 'Service not found | A1 Termite & Pest Control');
      this.form.message = this.service ? `I am interested in ${this.service.title.toLowerCase()}. ` : '';
      this.submitted = false;
    });
  }

  submitQuote(): void {
    this.submitted = true;
  }
}
