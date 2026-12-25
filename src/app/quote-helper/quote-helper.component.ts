import { Subscription } from 'rxjs';
import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, HostListener, Input, NgZone, OnDestroy } from '@angular/core';
import { NavigationEnd, Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-quote-helper',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './quote-helper.component.html',
  styleUrl: './quote-helper.component.scss'
})
export class QuoteHelperComponent implements AfterViewInit, OnDestroy {
  overQuote = false;
  private observer?: IntersectionObserver;
  private navigation?: Subscription;
  // Start compact so the floating panel never competes with the hero or forms.
  expanded = false;
  left: number | null = null;
  top: number | null = null;
  private finishDrag?: () => void;
  private suppressClick = false;
  private userMoved = false;

  constructor(private router: Router, private zone: NgZone) {}

  ngAfterViewInit(): void {
    if (typeof window === 'undefined') return;
    this.observeQuote();
    this.navigation = this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) this.observeQuote();
    });
  }

  ngOnDestroy(): void {
    this.finishDrag?.();
    this.navigation?.unsubscribe();
    this.observer?.disconnect();
  }

  private observeQuote(): void {
    this.observer?.disconnect();
    this.overQuote = false;
    const quote = document.getElementById('quote');
    if (!quote || typeof IntersectionObserver === 'undefined') return;
    this.observer = new IntersectionObserver(([entry]) => {
      this.overQuote = entry.isIntersecting;
      if (this.overQuote) this.collapseHelper();
    });
    this.observer.observe(quote);
  }

  @HostListener('document:keydown.escape')
  closeOnEscape(): void {
    if (this.expanded) this.collapseHelper();
  }

  @Input({ required: true }) quotePath = '/';

  goToQuote(): void {
    this.expanded = false;
    this.router.navigate([this.quotePath], { fragment: 'quote' });
  }

  collapseHelper(): void {
    this.expanded = false;
    if (!this.userMoved) {
      this.left = null;
      this.top = null;
    }
  }

  startDrag(event: PointerEvent): void {
    const target = event.target as HTMLElement;
    if (!event.isPrimary || event.button !== 0 || !target.closest('.drag-handle') || target.closest('.toggle-button')) return;

    const widget = event.currentTarget as HTMLElement;
    const bounds = widget.getBoundingClientRect();
    const maxX = document.documentElement.clientWidth - bounds.width - 8;
    const maxY = document.documentElement.clientHeight - bounds.height - 8;
    let x = bounds.left, y = bounds.top, frame = 0;
    let moved = false;

    // Snapshot layout once. Coalesce input outside Angular and commit the position on release.
    const move = (pointer: PointerEvent) => {
      if (pointer.pointerId !== event.pointerId) return;
      const dx = pointer.clientX - event.clientX;
      const dy = pointer.clientY - event.clientY;
      if (!moved && Math.hypot(dx, dy) < 7) return;
      moved = true;
      x = Math.max(8, Math.min(maxX, bounds.left + dx));
      y = Math.max(8, Math.min(maxY, bounds.top + dy));
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        widget.style.translate = `${x - bounds.left}px ${y - bounds.top}px`;
      });
    };
    this.finishDrag = () => {
      widget.removeEventListener('pointermove', move);
      cancelAnimationFrame(frame);
      widget.style.translate = '';
      this.finishDrag = undefined;
      if (moved) {
        this.left = x;
        this.top = y;
        this.userMoved = true;
        this.suppressClick = true;
        setTimeout(() => this.suppressClick = false, 0);
      }
    };
    widget.setPointerCapture(event.pointerId);
    this.zone.runOutsideAngular(() => widget.addEventListener('pointermove', move, { passive: true }));
  }

  endDrag(event: PointerEvent): void {
    if (event.isPrimary) this.finishDrag?.();
  }

  openFromLauncher(): void {
    if (this.suppressClick) return;
    this.expanded = true;
    this.placePanelForMobile();
  }

  private placePanelForMobile(): void {
    requestAnimationFrame(() => {
      if (!this.expanded) return;
      const widget = document.querySelector('.quote-helper') as HTMLElement | null;
      if (!widget) return;
      const viewportWidth = document.documentElement.clientWidth || window.innerWidth;
      const viewportHeight = document.documentElement.clientHeight || window.innerHeight;
      const bounds = widget.getBoundingClientRect();
      const maxLeft = Math.max(8, viewportWidth - bounds.width - 8);
      const maxTop = Math.max(8, viewportHeight - bounds.height - 8);

      if (this.left !== null || this.userMoved) {
        this.left = Math.max(8, Math.min(maxLeft, this.left ?? bounds.left));
        this.top = Math.max(8, Math.min(maxTop, this.top ?? bounds.top));
      } else if (viewportWidth <= 480) {
        this.left = Math.max(8, (viewportWidth - bounds.width) / 2);
        this.top = Math.max(8, viewportHeight - bounds.height - 92);
      }
    });
  }
}
