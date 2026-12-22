import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { ContentLinkDirective } from './content-link.directive';
import { ContentLink, ContentPart, ContentSection, RichText } from './page-content.model';
import { RichTextComponent } from './rich-text.component';
import { ServiceAreaLinksComponent } from './service-area-links.component';
import { serviceCategories } from './service-categories';
import { SuburbCheckerComponent } from './suburb-checker.component';

/** Lays out the sections of a page in the site's editorial style. */
@Component({
  selector: 'app-content-sections',
  standalone: true,
  imports: [ContentLinkDirective, RichTextComponent, ServiceAreaLinksComponent, SuburbCheckerComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './content-sections.component.html',
  styleUrl: './content-sections.component.scss'
})
export class ContentSectionsComponent {
  @Input({ required: true }) sections: ContentSection[] = [];
  /** Slug of the open page, left out of its "Other pest control services" list. */
  @Input() slug = '';
  @Input() quoteLink = '#quote';

  get otherServices(): ContentLink[] {
    return serviceCategories.flatMap(category => category.services)
      .filter(service => service.slug !== this.slug)
      .map(service => ({ label: service.title, text: service.text, href: '/services/' + service.slug }));
  }

  /** Quote buttons lead to the form on the page, or to the contact form where there is none. */
  target(link: ContentLink): string {
    return link.href === '#quote' ? this.quoteLink : link.href;
  }

  isPhone(link: ContentLink): boolean {
    return link.href.startsWith('tel:');
  }

  isList(part: ContentPart): part is RichText[] {
    return Array.isArray(part);
  }

  isDraft(part: ContentPart): part is { draft: string } {
    return typeof part === 'object' && 'draft' in part;
  }
}
