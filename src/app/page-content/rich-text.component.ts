import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { ContentLinkDirective } from './content-link.directive';
import { RichText } from './page-content.model';

type TextRun = { text: string; href?: string; strong?: boolean };

/** Shows content text, turning [label](link) and **bold** into real elements. */
@Component({
  selector: 'app-rich-text',
  standalone: true,
  imports: [ContentLinkDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `@for (run of runs; track $index) {@if (run.href) {<a [contentLink]="run.href">{{ run.text }}</a>} @else if (run.strong) {<strong>{{ run.text }}</strong>} @else {<ng-container>{{ run.text }}</ng-container>}}`,
  styles: `a { color: #1d5fe4; font-weight: var(--text-link-weight, 600); } a:hover { color: #154bb3; } a[href^='tel:'] { white-space: nowrap; }`
})
export class RichTextComponent {
  runs: TextRun[] = [];

  @Input({ required: true }) set text(value: RichText) {
    this.runs = [];
    let end = 0;
    for (const match of value.matchAll(/\[([^\]]+)\]\(([^)\s]+)\)|\*\*(.+?)\*\*/g)) {
      if (match.index! > end) this.runs.push({ text: value.slice(end, match.index) });
      this.runs.push(match[2] ? { text: match[1], href: match[2] } : { text: match[3], strong: true });
      end = match.index! + match[0].length;
    }
    if (end < value.length) this.runs.push({ text: value.slice(end) });
  }
}
