import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Meta, Title } from '@angular/platform-browser';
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

  constructor(route: ActivatedRoute, title: Title, meta: Meta) {
    const key = String(route.snapshot.data['pageKey'] ?? 'not-found');
    this.page = infoPages[key] ?? infoPages['not-found'];
    title.setTitle(`${this.page.title} | A1 Termite & Pest Control`);
    meta.updateTag({ name: 'description', content: this.page.description });
  }

  isTelephoneAction(): boolean {
    return this.page.actionPath.startsWith('tel:');
  }
}
