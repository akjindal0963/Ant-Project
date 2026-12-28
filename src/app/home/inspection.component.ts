import { AfterViewInit, ChangeDetectionStrategy, ChangeDetectorRef, Component, effect, inject, ElementRef, HostListener, OnDestroy, ViewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MenuVisibility } from '../site-layout/menu-visibility';

interface InspectionPoint {
  x: number;
  y: number;
  title: string;
  text: string;
  path: string;
  link: string;
  view?: string;
}

@Component({
  selector: 'app-inspection',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [RouterLink],
  templateUrl: './inspection.component.html',
  styleUrl: './inspection.component.scss'
})
export class InspectionComponent implements AfterViewInit, OnDestroy {
  @ViewChild('film') private film!: ElementRef<HTMLVideoElement>;
  @ViewChild('house') private house!: ElementRef<HTMLImageElement>;
  @ViewChild('model') private model!: ElementRef<HTMLElement>;
  @ViewChild('photoToggle') private photoToggle!: ElementRef<HTMLButtonElement>;

  readonly spots: InspectionPoint[] = [
    { x: 30, y: 34, title: 'Roof spaces', text: 'Gaps under the eaves can let rats and mice into the roof.', path: 'rodent-control', link: 'Rodent control', view: 'framing' },
    { x: 47, y: 57, title: 'Doors & windows', text: 'Ant trails along frames can reveal where ants enter the house.', path: 'ant-control', link: 'Ant control' },
    { x: 60, y: 85, title: 'Foundations', text: 'Mud tubes along the edge of a slab can be a sign of termites.', path: 'termite-inspections', link: 'Termite inspections', view: 'interior' }
  ];

  private readonly menu = inject(MenuVisibility);
  private readonly changeDetector = inject(ChangeDetectorRef);
  private resizeAnimation?: Animation;
  // Neither exists while the build writes the page out as HTML.
  private readonly motion = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)');
  private readonly connection = (globalThis.navigator as Navigator & {
    connection?: { saveData?: boolean; effectiveType?: string }
  } | undefined)?.connection;
  private readonly limitData = this.connection?.saveData ||
    ['slow-2g', '2g'].includes(this.connection?.effectiveType ?? '');
  private observer?: IntersectionObserver;
  private visible = false;
  private trigger?: HTMLButtonElement;
  private watchdog?: number;

  playback: 'idle' | 'playing' | 'paused' = 'idle';
  get touring(): boolean { return this.playback !== 'idle'; }

  hasPlayed = false;
  showingPhoto = false;
  filmFailed = false;
  photoFailed = false;
  modelFailed = false;
  selected?: InspectionPoint;

  constructor() {
    effect(() => {
      if (this.menu.open()) {
        clearTimeout(this.watchdog);
        this.film?.nativeElement.pause();
      } else if (this.visible) {
        this.syncPlayback();
      }
    });
  }

  ngAfterViewInit(): void {
    if (!this.motion) return;
    this.motion.addEventListener('change', this.motionChanged);
    // The house opens on the foundations view. Set here, not in the written-out HTML, so the
    // cutaway's load event is not missed. The film plays when asked for, once this is closed.
    void Promise.resolve().then(() => {
      this.selected = this.spots[2];
      this.changeDetector.markForCheck();
    });
    // The picture starts loading before the app does, so it may already have failed.
    const { complete, naturalWidth } = this.house.nativeElement;
    if (complete && !naturalWidth) void Promise.resolve().then(() => this.showPhotoInstead());
    // Short mobile screens may initially show only the very top of the house.
    if ('IntersectionObserver' in window) {
      this.observer = new IntersectionObserver(([entry]) => {
        this.visible = entry.intersectionRatio >= .55;
        this.syncPlayback();
      }, { threshold: .55 });
      this.observer.observe(this.model.nativeElement);
    } else {
      this.visible = true;
      this.syncPlayback();
    }
  }

  private readonly motionChanged = () => {
    if (this.motion?.matches) {
      this.resizeAnimation?.cancel();
      this.endTour();
    }
  };

  @HostListener('document:visibilitychange')
  syncPlayback(): void {
    const video = this.film.nativeElement;
    clearTimeout(this.watchdog);
    if (this.playback !== 'playing' || this.showingPhoto || !this.visible || document.hidden || this.menu.open()) {
      video.pause();
      return;
    }

    // Leave src unset until it is actually needed, including on reduced-data devices.
    if (!video.src) {
      video.src = this.limitData || this.connection?.effectiveType === '3g' || this.model.nativeElement.clientWidth <= 500
        ? '/assets/inspection/inside-small.mp4'
        : '/assets/inspection/inside.mp4';
    }
    if (!video.paused) return;
    video.muted = true;
    this.watchdog = window.setTimeout(() => this.endTour(), 3500);
    video.play().catch((error: DOMException) => {
      // An intentional pause can cancel an outstanding play request.
      if (error.name !== 'AbortError') this.endTour();
    });
  }

  onPlaying(): void {
    clearTimeout(this.watchdog);
    this.hasPlayed = true;
  }

  endTour(): void {
    this.playback = 'idle';
    this.changeDetector.markForCheck();
    this.syncPlayback();
  }

  togglePlayback(): void {
    if (this.playback === 'idle') {
      // Only a completed or skipped tour returns to the house. The film's
      // opening frame and closing frame share that exact camera position.
      this.film.nativeElement.currentTime = 0;
      this.playback = 'playing';
    } else {
      // Keep the same video element and playhead while the user pauses.
      this.playback = this.playback === 'playing' ? 'paused' : 'playing';
    }
    this.syncPlayback();
  }

  showPhotoInstead(): void {
    this.modelFailed = true;
    this.endTour();
    this.showingPhoto = !this.photoFailed;
  }

  togglePhoto(): void {
    this.selected = undefined;
    this.showingPhoto = !this.showingPhoto;
    this.syncPlayback();
    this.photoToggle.nativeElement.focus({ preventScroll: true });
  }

  inspect(spot: InspectionPoint, trigger: HTMLButtonElement): void {
    this.trigger = trigger;
    trigger.focus({ preventScroll: true });
    this.setDetail(this.selected === spot ? undefined : spot);
  }

  // Set the final layout once, then interpolate only the composited transform.
  // Measuring the current picture also keeps a quick second tap continuous.
  private setDetail(spot?: InspectionPoint): void {
    const model = this.model.nativeElement;
    const resize = !!spot !== !!this.selected && !this.motion?.matches && !!model.animate;
    const before = resize ? model.getBoundingClientRect() : undefined;
    this.selected = spot;
    if (!before) return;
    this.resizeAnimation?.cancel();
    this.changeDetector.detectChanges();
    const after = model.getBoundingClientRect();
    if (!after.width || !before.width) return;
    const dy = before.top - after.top + (before.height - after.height) / 2;
    this.resizeAnimation = model.animate([
      { transform: `translateY(${dy}px) scale(${before.width / after.width})` },
      { transform: 'translateY(0) scale(1)' }
    ], { duration: 480, easing: 'cubic-bezier(.2,.74,.22,1)' });
  }

  closeDetail(): void {
    this.setDetail(undefined);
    this.trigger?.focus({ preventScroll: true });
  }

  @HostListener('keydown.escape')
  onEscape(): void {
    if (this.showingPhoto && !this.modelFailed) this.togglePhoto();
    else if (this.selected) this.closeDetail();
    else if (this.touring) this.endTour();
  }

  ngOnDestroy(): void {
    if (!this.motion) return;
    this.resizeAnimation?.cancel();
    this.observer?.disconnect();
    this.motion.removeEventListener('change', this.motionChanged);
    clearTimeout(this.watchdog);
    this.film.nativeElement.pause();
  }
}
