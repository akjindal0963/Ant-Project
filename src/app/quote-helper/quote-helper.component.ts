import { CommonModule } from '@angular/common';
import { AfterViewInit, Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-quote-helper',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './quote-helper.component.html',
  styleUrl: './quote-helper.component.scss'
})
export class QuoteHelperComponent implements AfterViewInit {
  expanded = true;
  left: number | null = null;
  top: number | null = null;
  private dragStartX = 0;
  private dragStartY = 0;
  private widgetStartX = 0;
  private widgetStartY = 0;
  private moved = false;
  private suppressClick = false;
  private userMoved = false;

  constructor(private router: Router) {}

  ngAfterViewInit(): void {
    this.placePanelForMobile();
  }

  get quotePath(): string {
    const path = this.router.url.split(/[?#]/)[0];
    return path.startsWith('/services/') ? path : '/';
  }

  get quoteFragment(): string {
    if (this.router.url.startsWith('/services/ant-control')) return 'ant-quote';
    return /^\/services\/[^/?#]+/.test(this.router.url) ? 'service-quote' : 'quote';
  }

  goToQuote(): void {
    this.expanded = false;
    this.router.navigate([this.quotePath], { fragment: this.quoteFragment });
  }

  collapseHelper(): void {
    this.expanded = false;
    if (!this.userMoved) {
      this.left = null;
      this.top = null;
    }
  }

  startDrag(event: PointerEvent): void {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    const target = event.target as HTMLElement;
    if (!target.closest('.drag-handle') || target.closest('.toggle-button')) return;
    const widget = (event.currentTarget as HTMLElement).closest('.quote-helper') as HTMLElement;
    const bounds = widget.getBoundingClientRect();
    this.left = bounds.left;
    this.top = bounds.top;
    this.dragStartX = event.clientX;
    this.dragStartY = event.clientY;
    this.widgetStartX = bounds.left;
    this.widgetStartY = bounds.top;
    this.moved = false;
    this.userMoved = true;
    (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
  }

  moveDrag(event: PointerEvent): void {
    if (!((event.currentTarget as HTMLElement).hasPointerCapture(event.pointerId))) return;
    const dx = event.clientX - this.dragStartX;
    const dy = event.clientY - this.dragStartY;
    if (!this.moved && Math.hypot(dx, dy) < 7) return;
    this.moved = true;
    event.preventDefault();
    const widget = (event.currentTarget as HTMLElement).closest('.quote-helper') as HTMLElement;
    const viewportWidth = document.documentElement.clientWidth || window.innerWidth;
    const viewportHeight = document.documentElement.clientHeight || window.innerHeight;
    this.left = Math.max(8, Math.min(viewportWidth - widget.offsetWidth - 8, this.widgetStartX + dx));
    this.top = Math.max(8, Math.min(viewportHeight - widget.offsetHeight - 8, this.widgetStartY + dy));
  }

  endDrag(event: PointerEvent): void {
    const handle = event.currentTarget as HTMLElement;
    if (!handle.hasPointerCapture(event.pointerId)) return;
    handle.releasePointerCapture(event.pointerId);
    if (this.moved) {
      this.suppressClick = true;
      setTimeout(() => this.suppressClick = false, 0);
    }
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
