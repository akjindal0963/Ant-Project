import { ChangeDetectionStrategy, ChangeDetectorRef, Component, ElementRef, OnDestroy, ViewChild, afterNextRender } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { enquiryProblem, sendContactEnquiry } from '../contact-enquiry';
import { reviews as published, sampleReviews } from './reviews';

// Labelled samples stand in until there is a real review, then drop out by themselves.
const reviews = published.length ? published : sampleReviews;

/** Published reviews and a form that emails a new one to the business to check before it is added. */
@Component({ selector: 'app-reviews', changeDetection: ChangeDetectionStrategy.OnPush, standalone: true, imports: [FormsModule, RouterLink], templateUrl: './reviews.component.html', styleUrl: './reviews.component.scss' })
export class ReviewsComponent implements OnDestroy {
  @ViewChild('track') private track?: ElementRef<HTMLUListElement>;
  readonly reviews = reviews;
  readonly samples = !published.length;
  readonly stars = [1, 2, 3, 4, 5];
  readonly average = reviews.length ? (reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length).toFixed(1) : '';
  /** Whether the sliding row is at an end. */
  atStart = true;
  atEnd = true;
  dragging = false;
  private drag?: { x: number; left: number };
  private settle?: ReturnType<typeof setTimeout>;
  private resize?: ResizeObserver;
  form = { rating: 0, name: '', suburb: '', service: '', phone: '', text: '', consent: false };
  open = false;
  attempted = false;
  sending = false;
  sent = false;
  error = '';

  constructor(private readonly changeDetector: ChangeDetectorRef) {
    afterNextRender(() => {
      if (!this.track) return;
      this.startInTheMiddle(this.track.nativeElement);
      this.resize = new ResizeObserver(() => this.measure());
      this.resize.observe(this.track.nativeElement);
    });
  }

  ngOnDestroy(): void {
    this.resize?.disconnect();
    clearTimeout(this.settle);
  }

  measure(): void {
    const row = this.track!.nativeElement;
    this.atStart = row.scrollLeft <= 2;
    this.atEnd = row.scrollLeft + row.clientWidth >= row.scrollWidth - 2;
    this.changeDetector.detectChanges();
  }

  /** Slides one card left (-1) or right (1). */
  move(direction: number): void {
    const row = this.track!.nativeElement;
    this.slideTo(row, (Math.round(row.scrollLeft / this.step(row)) + direction) * this.step(row));
  }

  // Touch screens swipe the row natively; this adds the same with a mouse.
  grab(event: PointerEvent): void {
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    clearTimeout(this.settle);
    const row = this.track!.nativeElement;
    row.setPointerCapture(event.pointerId);
    this.drag = { x: event.clientX, left: row.scrollLeft };
    this.dragging = true;
    event.preventDefault();
  }

  pull(event: PointerEvent): void {
    if (this.drag) this.track!.nativeElement.scrollLeft = this.drag.left - (event.clientX - this.drag.x);
  }

  /** Comes to rest on a whole card, leaning the way it was dragged. */
  release(): void {
    if (!this.drag) return;
    const row = this.track!.nativeElement;
    const cards = row.scrollLeft / this.step(row);
    const forward = row.scrollLeft > this.drag.left;
    this.drag = undefined;
    this.slideTo(row, (forward ? Math.ceil(cards - .15) : Math.floor(cards + .15)) * this.step(row));
    // Snapping stays off until the slide ends, or the row would jump.
    this.settle = setTimeout(() => { this.dragging = false; this.changeDetector.markForCheck(); }, 500);
  }

  /** Opens with the 3rd review in the centre, so there is something to see on both sides. */
  private startInTheMiddle(row: HTMLElement): void {
    const step = this.step(row);
    const inView = row.clientWidth / step > 2 ? 3 : 1;
    const centre = Math.min(2, Math.floor((this.reviews.length - 1) / 2));
    row.scrollTo({ left: Math.max(0, centre - (inView - 1) / 2) * step, behavior: 'instant' });
  }

  private step(row: HTMLElement): number {
    const [first, second] = Array.from(row.children) as HTMLElement[];
    return second ? second.offsetLeft - first.offsetLeft : row.clientWidth;
  }

  private slideTo(row: HTMLElement, left: number): void {
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    row.scrollTo({ left, behavior: still ? 'auto' : 'smooth' });
  }

  async submit(reviewForm: NgForm): Promise<void> {
    this.attempted = true;
    this.error = '';
    if (this.sending) return;
    if (reviewForm.invalid || !this.form.rating) {
      reviewForm.control.markAllAsTouched();
      return;
    }
    this.sending = true;
    try {
      await sendContactEnquiry({
        name: this.form.name, email: '', phone: this.form.phone,
        message: ['WEBSITE REVIEW (not a booking enquiry)', `Rating: ${this.form.rating} out of 5`, `Suburb: ${this.form.suburb}`,
          `Service: ${this.form.service}`, 'Agreed to publish name, suburb and review: yes', '', this.form.text].join('\n')
      });
      this.sent = true;
    } catch (error) {
      this.error = enquiryProblem(error);
    } finally {
      this.sending = false;
      this.changeDetector.markForCheck();
    }
  }
}
