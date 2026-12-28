import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ContentLinkDirective } from '../page-content/content-link.directive';
import { ContentSectionsComponent } from '../page-content/content-sections.component';
import { ContentLink, PageContent } from '../page-content/page-content.model';
import { ResolvedPage } from '../page-content/page-loaders';
import { QuoteSectionComponent } from '../page-content/quote-section.component';
import { RichTextComponent } from '../page-content/rich-text.component';
import { SuburbCheckerComponent } from '../page-content/suburb-checker.component';
import { PageHeadService } from '../page-head.service';
import { priceNote, isQuoteOnlyService, startingPriceFor } from '../pricing';
import { serviceList } from '../service-page/service-list';

interface HeroPicture { src: string; srcset?: string; width: number; height: number; position?: string; model?: boolean; }

const technician: HeroPicture = {
  src: '/assets/technician.webp', srcset: '/assets/navigation/inspection.webp 768w, /assets/technician.webp 1536w',
  width: 1536, height: 1024, position: '90% 50%'
};
const home: HeroPicture = { src: '/assets/living.webp', width: 1100, height: 825 };
/** The house model with its walls cut away, which shows how termites get in. */
const termites: HeroPicture = { src: '/assets/inspection/interior.webp', width: 1120, height: 896, model: true };

/** Pages that open with another picture than the technician. null: pages people come to read or fill in. */
const pictures: Record<string, HeroPicture | null> = {
  'residential-pest-control': home, 'end-of-lease-pest-control': home, 'pest-protection-plans': home, 'prepare-for-pest-control': home,
  'termite-inspections': termites, 'termite-treatment': termites, 'termite-prevention': termites, 'early-signs-termites': termites,
  'pre-purchase-inspection': termites, 'termite-barriers': termites,
  'service-areas': null, faqs: null, 'contact-us': null, pricing: null, 'pest-control-cost-guide': null,
  'privacy-policy': null, 'terms-and-conditions': null
};

@Component({
  selector: 'app-source-content-page',
  standalone: true,
  imports: [RouterLink, ContentLinkDirective, ContentSectionsComponent, QuoteSectionComponent, RichTextComponent, SuburbCheckerComponent],
  templateUrl: './source-content-page.component.html',
  styleUrl: './source-content-page.component.scss'
})
export class SourceContentPageComponent {
  page?: PageContent;
  slug = '';
  parent: ContentLink | null = null;
  picture: HeroPicture | null = technician;

  constructor(route: ActivatedRoute, head: PageHeadService) {
    route.data.subscribe(data => {
      const { slug, content } = data['page'] as ResolvedPage;
      this.slug = slug;
      const isService = slug.startsWith('commercial-') || serviceList.some(service => service.slug === slug);
      this.page = content && isService && !isQuoteOnlyService(slug)
        ? { ...content, hero: { ...content.hero, price: { label: 'Starting from', value: startingPriceFor(slug), note: priceNote } } }
        : content;
      this.parent = content?.parent === undefined ? { label: 'Services', href: '/services' } : content.parent;
      this.picture = pictures[slug] === undefined ? technician : pictures[slug];
      if (content) head.describe(content.seoTitle, content.metaDescription);
      else head.describeMissing('Page not found | A1 Termite & Pest Control', 'Pest control and termite services across metropolitan Melbourne.');
    });
  }
}
