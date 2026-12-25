import { ChangeDetectionStrategy, ChangeDetectorRef, Component, ElementRef, EventEmitter, inject, Input, NgZone, OnInit, Output } from '@angular/core';
import { loadSuburbs, Suburb } from './suburb-search';

type Place = { name: string; x?: number; y?: number };
type Marked = { name: string; x: number; y: number };
type Label = { name: string; x: number; y: number; anchor: 'start' | 'end'; line?: string };

const onMap = (place: Place): place is Marked => place.x !== undefined && place.y !== undefined;

/**
 * Every suburb A1 services as a dot, which draws Melbourne around the bay.
 * It repeats what the search and the text beside it say, so screen readers skip it.
 */
@Component({
  selector: 'app-coverage-map',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true', '[class.showing-result]': 'choosable && places.length > 0' },
  template: `
    <div class="suburbs"></div>
    <svg viewBox="0 0 620 562" focusable="false">
      <text class="bay" x="205" y="352">Port Phillip</text>
      @for (place of nearby; track place.name) {<circle class="near" [attr.cx]="place.x" [attr.cy]="place.y" r="4.5"/>}
      @for (place of marked; track place.name) {<circle class="halo" [attr.cx]="place.x" [attr.cy]="place.y" r="15"/><circle class="found" [attr.cx]="place.x" [attr.cy]="place.y" r="6.5"/>}
      @for (label of labels; track label.name) {
        @if (label.line) {<path [attr.d]="label.line"/>}
        <text [attr.x]="label.x" [attr.y]="label.y" [attr.text-anchor]="label.anchor">{{ label.name }}</text>
      }
    </svg>
  `,
  styleUrl: './coverage-map.component.scss'
})
export class CoverageMapComponent implements OnInit {
  private readonly changeDetector = inject(ChangeDetectorRef);
  private readonly element: HTMLElement = inject(ElementRef).nativeElement;
  private readonly zone = inject(NgZone);

  marked: Marked[] = [];
  nearby: Marked[] = [];
  labels: Label[] = [];
  protected places: Marked[] = [];
  private pointed?: Suburb;

  /** Suburbs to light up and name. */
  @Input() set found(places: Place[]) {
    this.places = places.filter(onMap);
    this.pointed = undefined;
    this.draw();
  }
  /** Neighbours, a little brighter than the rest. */
  @Input() set near(places: Place[]) { this.nearby = places.filter(onMap); }
  /** Lets visitors point at the map to read a name, and pick a suburb. */
  @Input() choosable = false;
  @Output() readonly choose = new EventEmitter<Suburb>();

  ngOnInit(): void {
    if (!this.choosable || typeof window === 'undefined') return;
    // Moving the pointer should not recheck the whole page.
    this.zone.runOutsideAngular(() => {
      this.element.addEventListener('pointermove', event => { if (event.pointerType === 'mouse') void this.point(event); });
      this.element.addEventListener('pointerleave', () => this.show(undefined));
      this.element.addEventListener('click', async event => {
        const suburb = await this.nearest(event, 40);
        if (suburb) this.zone.run(() => this.choose.emit(suburb));
      });
    });
  }

  private async point(event: PointerEvent): Promise<void> {
    this.show(await this.nearest(event, 24));
  }

  private async nearest({ clientX, clientY }: MouseEvent, reach: number): Promise<Suburb | undefined> {
    const box = this.element.getBoundingClientRect();
    const scale = 620 / box.width;
    const list = await loadSuburbs().catch(() => []);
    let best: Suburb | undefined;
    for (const suburb of list) {
      if (!onMap(suburb)) continue;
      const distance = Math.hypot(suburb.x! - (clientX - box.left) * scale, suburb.y! - (clientY - box.top) * scale);
      if (distance < reach) [best, reach] = [suburb, distance];
    }
    return best;
  }

  private show(suburb: Suburb | undefined): void {
    if (suburb === this.pointed) return;
    this.pointed = suburb;
    this.element.style.cursor = suburb ? 'pointer' : '';
    this.draw();
    this.changeDetector.detectChanges();
  }

  private draw(): void {
    this.marked = this.pointed && onMap(this.pointed) ? [this.pointed] : this.places;
    this.labels = this.placeLabels(this.marked);
  }

  /** One name sits beside its dot. Several stand in a column, each with a line to its dot. */
  private placeLabels(places: Marked[]): Label[] {
    // More names than this would cover the map. The text lists them all.
    if (!places.length || places.length > 8) return [];
    const right = Math.max(...places.map(place => place.x)) < 410;
    const anchor = right ? 'start' : 'end';
    if (places.length === 1) return [{ name: places[0].name, x: places[0].x + (right ? 20 : -20), y: places[0].y + 7, anchor }];

    const across = right ? Math.max(...places.map(place => place.x)) + 46 : Math.min(...places.map(place => place.x)) - 46;
    const sorted = [...places].sort((a, b) => a.y - b.y);
    const middle = sorted.reduce((sum, place) => sum + place.y, 0) / sorted.length;
    const first = Math.min(Math.max(middle - (sorted.length - 1) * 14, 20), 545 - (sorted.length - 1) * 28);
    return sorted.map((place, index) => {
      const down = first + index * 28;
      const side = right ? 1 : -1;
      return { name: place.name, x: across, y: down + 7, anchor, line: `M${place.x + side * 9} ${place.y}L${across - side * 8} ${down}` };
    });
  }
}
