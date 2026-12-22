import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { areaList } from '../locations/area-list';
import { ContentLinkDirective } from './content-link.directive';
import { servicedSuburbs } from './serviced-suburbs';

const simplify = (name: string) => name.toLowerCase().replace(/[^a-z0-9]/g, '');

/** "Can't find your suburb?" search, shared by the home, service, location and advice pages. */
@Component({
  selector: 'app-suburb-checker',
  standalone: true,
  imports: [FormsModule, RouterLink, ContentLinkDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <form class="suburb-checker" role="search" (ngSubmit)="check()">
      <h3>Can't find your suburb?</h3>
      <p>Search for your Melbourne suburb to check our service coverage.</p>
      <div class="suburb-search">
        <label for="suburb-search">Enter your suburb</label>
        <div class="suburb-search-row">
          <input id="suburb-search" name="suburbSearch" type="search" list="suburb-suggestions" maxlength="55" autocomplete="off"
            placeholder="e.g. Altona North" [ngModel]="query" (ngModelChange)="suggest($event)">
          <button type="submit">Check coverage</button>
        </div>
        <datalist id="suburb-suggestions">@for (name of suggestions; track name) {<option [value]="name"></option>}</datalist>
      </div>
      @if (result; as found) {
        <div class="suburb-result" role="status">
          @if (found.serviced) {
            <strong>Yes, we service {{ found.name }}!</strong>
            <p>Request a personalised pest control quote for your property. Appointment availability depends on your pest problem and preferred date. For outer metropolitan localities, we will confirm coverage for your exact address.</p>
          } @else {
            <strong>Please confirm coverage for {{ found.name }}</strong>
            <p>We couldn't confirm this suburb automatically. Contact us and we'll check service availability for your address.</p>
          }
          <p class="suburb-next">
            <a [contentLink]="quoteLink">{{ found.serviced ? 'Get a free quote' : 'Request a free quote' }}</a>
            <a href="tel:+61406161308">Call 0406 161 308</a>
            @if (found.slug) {<a [routerLink]="['/service-areas', found.slug]">View {{ found.name }} pest control</a>}
          </p>
        </div>
      }
      <p class="suburb-source">Coverage is based on metropolitan Melbourne service areas. Appointment times and specialist treatments are subject to confirmation. Locality reference: <a contentLink="https://www.land.vic.gov.au/maps-and-spatial/spatial-data/vicmap-catalogue/vicmap-admin">Vicmap</a>.</p>
    </form>
  `,
  styleUrl: './suburb-checker.component.scss'
})
export class SuburbCheckerComponent {
  /** Where the quote link leads. Pages without a form of their own pass the contact form. */
  @Input() quoteLink = '#quote';

  query = '';
  suggestions: string[] = [];
  result?: { name: string; serviced: boolean; slug?: string };

  suggest(value: string): void {
    this.query = value;
    this.result = undefined;
    const typed = simplify(value);
    this.suggestions = typed.length < 2 ? [] : servicedSuburbs.filter(name => simplify(name).startsWith(typed)).slice(0, 12);
  }

  check(): void {
    const typed = simplify(this.query);
    if (!typed) return;
    const name = servicedSuburbs.find(suburb => simplify(suburb) === typed);
    this.result = {
      name: name ?? this.query.trim(),
      serviced: !!name,
      slug: areaList.find(area => simplify(area.name) === typed)?.slug
    };
  }
}
