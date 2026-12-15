import { AfterViewInit, Component, HostListener, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { QuoteHelperComponent } from '../quote-helper/quote-helper.component';
import { serviceGroups } from '../service-page/service-pages.data';
import { serviceAreas, serviceAreaGroups } from '../locations/locations.data';
import { filter, Subscription } from 'rxjs';

@Component({ selector: 'app-site-layout', standalone: true, imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive, QuoteHelperComponent], templateUrl: './site-layout.component.html', styleUrl: './site-layout.component.scss' })
export class SiteLayoutComponent implements AfterViewInit, OnDestroy {
  readonly serviceGroups = serviceGroups;
  readonly locationGroups = serviceAreaGroups.map(region => ({ region, areas: serviceAreas.filter(area => area.region === region) }));
  private revealObserver?: IntersectionObserver;
  private revealFrame = 0;
  private navigationSubscription: Subscription;

  constructor(private router: Router) {
    this.navigationSubscription = this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => this.schedulePageReveal());
  }

  ngAfterViewInit(): void {
    this.schedulePageReveal();
  }

  ngOnDestroy(): void {
    this.revealObserver?.disconnect();
    this.navigationSubscription.unsubscribe();
    if (this.revealFrame) cancelAnimationFrame(this.revealFrame);
  }

  private schedulePageReveal(): void {
    if (typeof requestAnimationFrame === 'undefined') return;
    if (this.revealFrame) cancelAnimationFrame(this.revealFrame);
    this.revealFrame = requestAnimationFrame(() => {
      this.revealFrame = 0;
      this.watchPageContent();
    });
  }

  private watchPageContent(): void {
    this.revealObserver?.disconnect();
    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const items = document.querySelectorAll<HTMLElement>([
      '.home-page .service-card', '.service-group .service-card', '.steps-grid article',
      '.coverage-grid article', '.ants-page .steps article', '.species-card',
      '.questions details', '.faq-list details', '.content-sections article',
      '.services-hero-note', '.service-hero-note', '.home-tagline .tagline-word'
    ].join(','));
    if (!items.length) return;

    this.revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        this.revealObserver?.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' });

    items.forEach((item, index) => {
      item.style.setProperty('--reveal-delay', `${Math.min(index % 5, 4) * 55}ms`);
      item.classList.add('scroll-reveal');
      this.revealObserver?.observe(item);
    });
  }

  get quotePath(): string {
    const path = this.router.url.split(/[?#]/)[0];
    if (path === '/') return '/';
    const serviceBrief = /^\/content\/(general-pest-control|residential-pest-control|commercial-pest-control|ant-control|cockroach-control|rodent-control|spider-control|bed-bug-control|flea-control|wasp-control|bee-management|silverfish-control|carpet-beetle-control|carpet-moth-control|millipede-control|mealybug-control|possum-management|termite-inspections|termite-treatment|termite-prevention|termite-barriers|pre-purchase-inspection|end-of-lease-pest-control)$/;
    return path.startsWith('/services/') || serviceBrief.test(path) ? path : '/content/contact-us';
  }
  get quoteFragment(): string {
    return 'quote';
  }

  closeNavMenus(): void {
    document.querySelectorAll<HTMLDetailsElement>('.site-header .nav-dropdown[open]').forEach(menu => menu.open = false);
  }

  onDropdownToggle(event: Event): void {
    const opened = event.currentTarget as HTMLDetailsElement;
    if (!opened.open) return;
    document.querySelectorAll<HTMLDetailsElement>('.site-header .nav-dropdown[open]').forEach(menu => {
      if (menu !== opened) menu.open = false;
    });
  }

  @HostListener('document:click', ['$event'])
  closeMenusOnOutsideClick(event: MouseEvent): void {
    const target = event.target;
    if (target instanceof Element && !target.closest('.site-header .nav-dropdown')) this.closeNavMenus();
  }

  @HostListener('document:keydown.escape')
  closeMenusOnEscape(): void {
    const openMenu = document.querySelector<HTMLDetailsElement>('.site-header .nav-dropdown[open]');
    if (!openMenu) return;
    this.closeNavMenus();
    openMenu.querySelector<HTMLElement>('summary')?.focus();
  }
}
