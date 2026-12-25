import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ContentLinkDirective } from '../page-content/content-link.directive';
import { ContentSectionsComponent } from '../page-content/content-sections.component';
import { ContentLink, PageContent } from '../page-content/page-content.model';
import { ResolvedPage } from '../page-content/page-loaders';
import { QuoteSectionComponent } from '../page-content/quote-section.component';
import { RichTextComponent } from '../page-content/rich-text.component';
import { PageHeadService } from '../page-head.service';

@Component({
  selector: 'app-source-content-page',
  standalone: true,
  imports: [RouterLink, ContentLinkDirective, ContentSectionsComponent, QuoteSectionComponent, RichTextComponent],
  templateUrl: './source-content-page.component.html',
  styleUrl: './source-content-page.component.scss'
})
export class SourceContentPageComponent {
  page?: PageContent;
  slug = '';
  parent: ContentLink | null = null;

  constructor(route: ActivatedRoute, head: PageHeadService) {
    route.data.subscribe(data => {
      const { slug, content } = data['page'] as ResolvedPage;
      this.slug = slug;
      this.page = content;
      this.parent = content?.parent === undefined ? { label: 'Services', href: '/services' } : content.parent;
      if (content) head.describe(content.seoTitle, content.metaDescription);
      else head.describeMissing('Page not found | A1 Termite & Pest Control', 'Pest control and termite services across metropolitan Melbourne.');
    });
  }

  /** Card grids need more room than plain reading text. */
  get hasCards(): boolean {
    return !!this.page?.sections.some(section => section.blocks.some(block => block.type === 'cards'));
  }

  /** Long titles above an introduction use a smaller size, so the hero keeps its proportions. */
  get hasLongTitle(): boolean {
    return !!this.page?.hero.lead && this.page.title.length > 34;
  }
}
