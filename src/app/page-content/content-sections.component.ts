import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { priceNote, isQuoteOnlyService, startingPriceFor } from '../pricing';
import { serviceList } from '../service-page/service-list';
import { CertificationsComponent } from '../certifications/certifications.component';
import { ContentLinkDirective } from './content-link.directive';
import { ContentLink, ContentPart, ContentSection, RichText } from './page-content.model';
import { RichTextComponent } from './rich-text.component';
import { ServiceAreaLinksComponent } from './service-area-links.component';
import { serviceCategories, ServiceSummary } from './service-categories';
import { SuburbCheckerComponent } from './suburb-checker.component';

/** Lays out the sections of a page: each title on the left, what it introduces on the right. */
@Component({
  selector: 'app-content-sections',
  standalone: true,
  imports: [NgTemplateOutlet, CertificationsComponent, ContentLinkDirective, RichTextComponent, ServiceAreaLinksComponent, SuburbCheckerComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './content-sections.component.html',
  styleUrl: './content-sections.component.scss'
})
export class ContentSectionsComponent {
  @Input({ required: true }) sections: ContentSection[] = [];
  /** Slug of the open page, left out of its "Other pest control services" list. */
  @Input() slug = '';
  @Input() quoteLink = '#quote';

  readonly priceNote = priceNote;

  get startingPrice(): string {
    return startingPriceFor(this.slug);
  }

  get isQuoteOnly(): boolean {
    return isQuoteOnlyService(this.slug);
  }

  /** A page's pricing section is shown as the same short price band the suburb pages use. */
  isPriceBand({ title, blocks }: ContentSection): boolean {
    return /pricing/i.test(title ?? '') && blocks.some(block => block.type === 'panel');
  }

  /** Questions followed by a "Have a question?" box, which sits under the title on wide screens. */
  isFaqWithPanel({ blocks }: ContentSection): boolean {
    return blocks.some(block => block.type === 'faqs') && blocks.some(block => block.type === 'panel');
  }

  /** Service pages show the suburb search full width with the map; other pages keep it in the column. */
  get isService(): boolean {
    return this.slug.startsWith('commercial-') || serviceList.some(service => service.slug === this.slug);
  }

  /** On service pages the suburb search sits just above the list of suburbs. */
  hasAreas({ blocks }: ContentSection): boolean {
    return blocks.some(block => block.type === 'areas');
  }

  get hasSuburbList(): boolean {
    return this.sections.some(section => this.hasAreas(section));
  }

  hasChecker({ blocks }: ContentSection): boolean {
    return blocks.some(block => block.type === 'suburb-checker');
  }

  /** A page's own wording of its services where it has one, otherwise every service. */
  serviceCards(links?: ContentLink[]): { slug: string; title: string; text?: string }[] {
    return links?.map(link => ({ slug: link.href.split('/').pop()!, title: link.label, text: link.text })) ?? this.otherServices;
  }

  get otherServices(): ServiceSummary[] {
    return serviceCategories.flatMap(category => category.services).filter(service => service.slug !== this.slug);
  }

  /** Directories, suburb lists and texts in threes run across the page, below their title. */
  isWide({ blocks }: ContentSection): boolean {
    return blocks.some(block => block.type === 'other-services' || block.type === 'service-cards' || block.type === 'areas' || block.type === 'cards' && block.columns === 3 && !block.steps);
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
}
