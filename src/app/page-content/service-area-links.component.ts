import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { featuredAreas } from '../locations/area-list';

/** Links to the suburbs that have a page of their own, one column for each Melbourne region. */
@Component({
  selector: 'app-service-area-links',
  standalone: true,
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="regions">
      @for (group of groups; track group.region) {
        <nav [attr.aria-label]="group.region">
          <h3>{{ group.region }}</h3>
          <ul>@for (area of group.areas; track area.slug) {<li><a class="text-link" [routerLink]="['/service-areas', area.slug]">{{ area.name }}</a></li>}</ul>
        </nav>
      }
    </div>
    <p>These suburbs have a page of their own. We service the rest of metropolitan Melbourne too, so search for yours if it isn’t here.</p>
  `,
  styles: `
    :host { display: block; container-type: inline-size; }
    .regions { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 34px 26px; }
    @container (min-width: 560px) { .regions { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
    @container (min-width: 900px) { .regions { grid-template-columns: repeat(5, minmax(0, 1fr)); } }
    h3 { font: 500 17px/1.4 var(--font-body); letter-spacing: 0; }
    ul { margin: 8px 0 0; padding: 0; list-style: none; }
    a { display: inline-block; padding: 4px 0; font-size: 17px; font-weight: 400; line-height: 1.4; }
    p { max-width: 44em; margin-top: 28px; color: var(--slate); font-size: 17px; }
  `
})
export class ServiceAreaLinksComponent {
  readonly groups = featuredAreas;
}
