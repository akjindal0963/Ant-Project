import { ChangeDetectionStrategy, ChangeDetectorRef, Component, DestroyRef, inject, Input } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ContentLinkDirective } from './content-link.directive';
import { CoverageMapComponent } from './coverage-map.component';
import { loadSuburbs, matchingSuburbs, readSearch, Suburb, suburbNamed } from './suburb-search';

/** Suburb and postcode search, shared by the home, service, location and advice pages. */
@Component({
  selector: 'app-suburb-checker',
  standalone: true,
  imports: [FormsModule, RouterLink, ContentLinkDirective, CoverageMapComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './suburb-checker.component.html',
  styleUrl: './suburb-checker.component.scss'
})
export class SuburbCheckerComponent {
  private readonly changeDetector = inject(ChangeDetectorRef);

  /** Where the quote link leads. Pages without a form of their own pass the contact form. */
  @Input() quoteLink = '#quote';
  /** Shows the search as a section of its own, next to the map of every suburb we service. */
  @Input() map = false;
  /** The search opens the page and brings its own title. */
  @Input() opensPage = false;

  query = '';
  suggestions: string[] = [];
  answer?: 'yes' | 'which' | 'unfinished' | 'unsure' | 'offline';
  heading = '';
  found: Suburb[] = [];

  constructor() {
    // The header search sends suburbs without a page of their own here: ?suburb=Coburg
    inject(ActivatedRoute).queryParamMap.pipe(takeUntilDestroyed(inject(DestroyRef))).subscribe(params => {
      const asked = params.get('suburb');
      if (asked && typeof window !== 'undefined') {
        this.query = asked;
        void this.check();
      }
    });
  }

  async suggest(value: string): Promise<void> {
    const picked = this.suggestions.includes(value);
    this.query = value;
    this.clear();
    if (picked) return this.check();
    const list = value.trim().length < 2 ? [] : await loadSuburbs().catch(() => []);
    // Another letter may have been typed while the list was on its way.
    if (value !== this.query) return;
    this.suggestions = matchingSuburbs(list, value).slice(0, 12).map(suburb => `${suburb.name} ${suburb.postcodes[0]}`);
    this.changeDetector.markForCheck();
  }

  choose(suburb: Suburb): void {
    this.query = `${suburb.name} ${suburb.postcodes[0]}`;
    void this.check();
  }

  async check(): Promise<void> {
    const typed = this.query.trim();
    const { name, postcode } = readSearch(typed);
    this.clear();
    if (!name && !postcode) return;
    this.heading = typed;
    try {
      const list = await loadSuburbs();
      const exact = name ? suburbNamed(list, name) : undefined;
      const matches = exact ? [exact] : matchingSuburbs(list, typed);
      if (!name && postcode.length < 4) this.answer = 'unfinished';
      else if (!matches.length) this.answer = 'unsure';
      else if (name && matches.length > 1) this.answer = 'which';
      else {
        this.answer = 'yes';
        this.heading = matches.length > 1 ? `postcode ${postcode}` : name ? matches[0].name : `${matches[0].name} ${postcode}`;
      }
      this.found = matches.slice(0, 16);
    } catch {
      this.answer = 'offline';
    }
    this.changeDetector.markForCheck();
  }

  private clear(): void {
    this.answer = undefined;
    this.found = [];
    this.suggestions = [];
  }
}
