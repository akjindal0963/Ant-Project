import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { QuoteContent } from '../page-content/page-content.model';
import { QuoteSectionComponent } from '../page-content/quote-section.component';
import { serviceCategories } from '../page-content/service-categories';
import { SuburbCheckerComponent } from '../page-content/suburb-checker.component';
import { PageHeadService } from '../page-head.service';

@Component({
  selector: 'app-services-index',
  standalone: true,
  imports: [RouterLink, QuoteSectionComponent, SuburbCheckerComponent],
  templateUrl: './services-index.component.html',
  styleUrl: './services-index.component.scss'
})
export class ServicesIndexComponent {
  readonly categories = serviceCategories;
  readonly quote: QuoteContent = {
    title: 'Need help choosing the right service?',
    text: [
      '**Talk to A1 about the signs at your property.**',
      'Call or use the form to explain what you have noticed. We will discuss service availability and a personalised quote.'
    ],
    asideTitle: 'Start with a conversation.',
    aside: ['Tell us where the activity is happening and what you have observed.'],
    formTitle: 'Not sure what pest it is?',
    formText: 'Tell us what you have seen and we will discuss the next step.',
    formPrivacy: 'Read our [privacy policy](/privacy-policy).'
  };

  constructor(head: PageHeadService) {
    head.describe('Pest Control Services Melbourne | A1 Termite & Pest Control',
      'Explore A1 Termite & Pest Control services in Melbourne, including ants, cockroaches, rodents, bed bugs, termites and other pest concerns.');
  }
}
