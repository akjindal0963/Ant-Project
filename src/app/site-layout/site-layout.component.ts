import { AfterViewInit, Component, OnDestroy } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { QuoteHelperComponent } from '../quote-helper/quote-helper.component';
import { filter, Subscription } from 'rxjs';

@Component({ selector: 'app-site-layout', standalone: true, imports: [RouterOutlet, RouterLink, RouterLinkActive, QuoteHelperComponent], templateUrl: './site-layout.component.html', styleUrl: './site-layout.component.scss' })
export class SiteLayoutComponent implements AfterViewInit, OnDestroy {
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
    return path.startsWith('/services/') ? path : '/';
  }
  get quoteFragment(): string {
    if (this.router.url.startsWith('/services/ant-control')) return 'ant-quote';
    return /^\/services\/[^/?#]+/.test(this.router.url) ? 'service-quote' : 'quote';
  }
}
