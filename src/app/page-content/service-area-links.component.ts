import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { featuredAreas } from '../locations/area-list';

/** The 32 featured suburb pages, grouped by Melbourne region. */
@Component({
  selector: 'app-service-area-links',
  standalone: true,
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @for (group of groups; track group.region) {
      <div class="location-region">
        <h3>{{ group.region }}</h3>
        <nav class="location-shortcuts" [attr.aria-label]="group.region">
          @for (area of group.areas; track area.slug) {<a [routerLink]="['/service-areas', area.slug]">{{ area.name }}</a>}
        </nav>
      </div>
    }
  `,
  styleUrl: './service-area-links.component.scss'
})
export class ServiceAreaLinksComponent {
  readonly groups = featuredAreas;
}
