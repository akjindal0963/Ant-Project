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

  constructor(route: ActivatedRoute, title: Title, meta: Meta) {
    route.paramMap.subscribe(params => {
      this.area = serviceAreas.find(item => item.slug === params.get('slug'));
      title.setTitle(this.area ? `Pest Control ${this.area.name} | A1 Termite & Pest Control` : 'Service area | A1 Termite & Pest Control');
      meta.updateTag({ name: 'description', content: this.area ? `Ask A1 about pest control in ${this.area.name}. Share your pest concern and address to confirm service availability and request a clear quote.` : 'Contact A1 Termite & Pest Control to check service availability across Melbourne.' });
    });
  }
}
