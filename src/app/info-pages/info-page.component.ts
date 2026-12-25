import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PageHeadService } from '../page-head.service';
import { infoPages, InfoPageData } from './info-pages.data';

@Component({
  selector: 'app-info-page',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './info-page.component.html',
  styleUrl: './info-page.component.scss'
})
export class InfoPageComponent {
  page: InfoPageData;

  constructor(route: ActivatedRoute, head: PageHeadService) {
    const key = String(route.snapshot.data['pageKey'] ?? 'not-found');
    this.page = infoPages[key] ?? infoPages['not-found'];
    head.describeMissing(`${this.page.title} | A1 Termite & Pest Control`, this.page.description);
  }

  isTelephoneAction(): boolean {
    return this.page.actionPath.startsWith('tel:');
  }
}
