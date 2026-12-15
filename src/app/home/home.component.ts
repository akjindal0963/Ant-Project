import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { serviceAreas } from '../locations/locations.data';
import { Meta, Title } from '@angular/platform-browser';

@Component({ selector: 'app-home', standalone: true, imports: [CommonModule, RouterLink, FormsModule], templateUrl: './home.component.html', styleUrl: './home.component.scss' })
export class HomeComponent {
  areas = serviceAreas;
  form = { name: '', phone: '', email: '', pest: '', suburb: '', message: '' };
  submitted = false;
  constructor(title: Title, meta: Meta) {
    title.setTitle('Pest Control Melbourne | A1 Termite & Pest Control');
    meta.updateTag({ name: 'description', content: 'Need pest control in Melbourne? A1 Termite & Pest Control offers targeted pest treatments for homes and businesses. Get a free quote today.' });
  }
  submitQuote(): void { this.submitted = true; }
}
