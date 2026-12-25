import { AfterViewInit, Component, ElementRef, HostListener, inject, NgZone, OnDestroy, ViewChild } from '@angular/core';
import { DOCUMENT, ViewportScroller } from '@angular/common';
import { NavigationEnd, NavigationStart, Router, RouterLink, RouterOutlet, Scroll } from '@angular/router';
import { QuoteHelperComponent } from '../quote-helper/quote-helper.component';
import { abn, licenceNumber } from '../business-details';
import { serviceGroups, serviceList } from '../service-page/service-list';
import { areaList, serviceAreaGroups } from '../locations/area-list';
import { filter, Subscription } from 'rxjs';
import { commercialPages, DirectoryLink, resourcePages } from './menu-pages';
import { MenuVisibility } from './menu-visibility';

type NavigationLink = {
  label: string;
  /** Links without a path open the directory of the same name. */
  path?: string;
  /** Shown as a picture tile in the mobile menu. The other links are rows with an icon. */
  photo?: string;
  icon?: string;
};
type Directory = {
  title: string;
  all: string;
  path: string;
  /** Search field of a long directory. The short ones have none and show all their pages at once. */
  prompt?: string;
  groups: { title: string; short: string; links: DirectoryLink[] }[];
};

// Keep succinct menu labels while matching the full service titles in searches.
const serviceNames: Record<string, string> = {
  'general-pest-control': 'General pest control', 'ant-control': 'Ants', 'cockroach-control': 'Cockroaches',
  'rodent-control': 'Rodents', 'spider-control': 'Spiders', 'bed-bug-control': 'Bed bugs',
  'flea-control': 'Fleas & ticks', 'wasp-control': 'Wasps', 'bee-management': 'Bees',
  'silverfish-control': 'Silverfish', 'carpet-beetle-control': 'Carpet beetles', 'carpet-moth-control': 'Carpet moths',
  'millipede-control': 'Millipedes', 'mealybug-control': 'Mealybugs', 'possum-management': 'Possums',
  'termite-inspections': 'Termite inspections', 'termite-treatment': 'Termite treatment',
  'termite-prevention': 'Termite prevention', 'termite-barriers': 'Termite barriers',
  'pre-purchase-inspection': 'Pre-purchase inspections', 'end-of-lease-pest-control': 'End-of-lease treatments',
  'residential-pest-control': 'Residential pest control', 'commercial-pest-control': 'Commercial pest control'
};

const serviceSlugs = new Set<string>(serviceList.map(service => service.slug));
const resourceSlugs = new Set(['pest-control-guides', ...resourcePages.map(page => page.path.split('/').pop())]);
const directories: Directory[] = [
  {
    title: 'Services', all: 'All pest control services', path: '/services', prompt: 'Search services',
    groups: serviceGroups.map(group => ({
      title: group.title,
      short: group.title === 'Termite services' ? 'Termites' : group.title.replace(' services', ''),
      links: group.services.map(service => ({
        label: serviceNames[service.slug] ?? service.title,
        path: '/services/' + service.slug,
        keywords: service.title + (service.slug === 'rodent-control' ? ' rats mice' : '')
      }))
    }))
  },
  {
    title: 'Locations', all: 'All Melbourne service areas', path: '/content/service-areas', prompt: 'Search by suburb',
    groups: serviceAreaGroups.map(region => ({
      title: region,
      short: { 'Western suburbs': 'West', 'Northern suburbs': 'North', 'Eastern suburbs': 'East',
        'South-eastern suburbs': 'South east', 'Inner Melbourne': 'Inner' }[region],
      links: areaList.filter(area => area.region === region).map(area => ({
        label: area.name, path: '/service-areas/' + area.slug, keywords: region
      })).sort((a, b) => a.label.localeCompare(b.label))
    }))
  },
  {
    title: 'Commercial', all: 'All commercial pest control', path: '/services/commercial-pest-control',
    groups: [{ title: 'Industries', short: 'Industries', links: commercialPages }]
  },
  {
    title: 'Resources', all: 'Pest advice & guides', path: '/content/pest-control-guides',
    groups: [{ title: 'Resources', short: 'Resources', links: resourcePages }]
  }
];

const footerGroups: { title: string; links: { label: string; path: string; fragment?: string }[] }[] = [
  { title: 'Our services', links: [
    { label: 'Residential pest control', path: '/services/residential-pest-control' },
    { label: 'General pest control', path: '/services/general-pest-control' },
    { label: 'Ant control', path: '/services/ant-control' },
    { label: 'Cockroach control', path: '/services/cockroach-control' },
    { label: 'Rodent control', path: '/services/rodent-control' },
    { label: 'Termite inspections', path: '/services/termite-inspections' },
    { label: 'Termite treatment', path: '/services/termite-treatment' },
    { label: 'Bed bug control', path: '/services/bed-bug-control' },
    { label: 'End-of-lease pest control', path: '/services/end-of-lease-pest-control' },
    { label: 'View all 19 services', path: '/services' }
  ] },
  { title: 'Commercial pest control', links: [
    { label: 'Restaurants and cafes', path: '/services/commercial-restaurant-pest-control' },
    { label: 'Childcare centres', path: '/services/commercial-childcare-pest-control' },
    { label: 'Warehouses and logistics', path: '/services/commercial-warehouse-pest-control' },
    { label: 'Property managers and strata', path: '/services/commercial-property-manager-pest-control' },
    { label: 'View all 8 industries', path: '/services/commercial-pest-control' }
  ] },
  { title: 'Resources', links: [
    { label: 'Pricing and quotations', path: '/pricing' },
    { label: 'Prepare for pest control', path: '/content/prepare-for-pest-control' },
    { label: 'Protection plans', path: '/content/pest-protection-plans' },
    { label: 'Service commitment', path: '/content/service-commitment' },
    { label: 'Pest advice & guides', path: '/content/pest-control-guides' },
    { label: 'FAQs', path: '/faqs' }
  ] },
  { title: 'Company', links: [
    { label: 'About us', path: '/about' },
    { label: 'Contact us', path: '/contact' },
    { label: 'Request a quote', path: '/content/contact-us', fragment: 'quote' },
    { label: 'Privacy policy', path: '/privacy-policy' },
    { label: 'Terms & Conditions', path: '/terms' },
    { label: 'Image credits', path: '/image-credits' }
  ] },
  { title: 'Service areas', links: [{ label: 'View all 32 service areas', path: '/content/service-areas' }] }
];

@Component({ selector: 'app-site-layout', standalone: true, imports: [RouterOutlet, RouterLink, QuoteHelperComponent], templateUrl: './site-layout.component.html', styleUrl: './site-layout.component.scss' })
export class SiteLayoutComponent implements AfterViewInit, OnDestroy {
  private revealObserver?: IntersectionObserver;
  private revealFrame = 0;
  private lastPage?: string;
  private pageChanged = false;
  /** Pages without a quote form of their own send visitors to the contact page. */
  private pageHasQuote = true;
  private navigationSubscription: Subscription;
  private readonly document = inject(DOCUMENT);
  /** There is no window while the build writes the pages out as HTML. */
  private readonly inBrowser = typeof window !== 'undefined';
  /** The first page is already on screen, and perhaps being read, when the app takes it over. */
  private takingOver = this.inBrowser && !!document.querySelector('[ng-server-context]');

  constructor(private router: Router, private scroller: ViewportScroller, private menu: MenuVisibility, private zone: NgZone) {
    scroller.setOffset(() => [0, this.header?.nativeElement.offsetHeight ?? 0]);
    scroller.setHistoryScrollRestoration('manual');
    this.navigationSubscription = this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => {
        this.setCurrentPage();
        this.closeNavMenus();
        const page = this.router.url.split(/[?#]/)[0];
        this.pageChanged = page !== this.lastPage;
        this.lastPage = page;
        if (this.pageChanged) this.schedulePageReveal();
      });
    this.navigationSubscription.add(this.router.events.subscribe(event => {
      // The first navigation began before this component existed.
      if (event instanceof NavigationStart) this.takingOver = false;
      else if (event instanceof Scroll && !this.takingOver) this.placePage(event);
    }));
  }

  /** Opens a page at its top, or at the #section in its address. Only moves within a page glide. */
  private placePage({ anchor, position }: Scroll): void {
    if (anchor && !position) this.scroller.scrollToAnchor(anchor);
    else window.scrollTo({ top: 0, behavior: this.pageChanged ? 'instant' : 'auto' });
  }

  ngAfterViewInit(): void {
    if (!this.inBrowser) {
      // Once this drawing pass is over, so the changed links are written out too.
      void Promise.resolve().then(() => this.checkForQuote());
      return;
    }
    this.markerObserver = new ResizeObserver(() => this.restoreMarker());
    this.markerObserver.observe(this.navLinks.nativeElement);
    const desktop = window.matchMedia('(min-width: 1080px)');
    desktop.addEventListener('change', this.onBreakpoint);
    this.navigationSubscription.add(() => desktop.removeEventListener('change', this.onBreakpoint));
    window.visualViewport?.addEventListener('resize', this.fitResults);
    this.navigationSubscription.add(() => window.visualViewport?.removeEventListener('resize', this.fitResults));
    this.schedulePageReveal();
  }

  private readonly onBreakpoint = () => this.closeNavMenus();

  ngOnDestroy(): void {
    this.navigationSubscription.unsubscribe();
    if (!this.inBrowser) return;
    cancelAnimationFrame(this.fitFrame);
    this.markerObserver?.disconnect();
    this.revealObserver?.disconnect();
    this.menu.open.set(false);
    if (this.revealFrame) cancelAnimationFrame(this.revealFrame);
  }

  private schedulePageReveal(): void {
    if (!this.inBrowser) return;
    if (this.revealFrame) cancelAnimationFrame(this.revealFrame);
    // These observers update DOM styles only. Scrolling should not recheck forms and routes.
    this.zone.runOutsideAngular(() => {
      this.revealFrame = requestAnimationFrame(() => {
        this.revealFrame = 0;
        this.checkForQuote();
        this.watchPageContent();
      });
    });
  }

  private checkForQuote(): void {
    const found = !!this.document.getElementById('quote');
    if (found !== this.pageHasQuote) this.zone.run(() => this.pageHasQuote = found);
  }

  private watchPageContent(): void {
    this.revealObserver?.disconnect();
    if (typeof IntersectionObserver === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const items = document.querySelectorAll<HTMLElement>([
      '.service-grid .service-card', '.steps-grid article', '.home-why-grid article', '.coverage-grid article',
      '.additional-home-service-grid article', '.home-price-grid article', '.home-tagline .tagline-word', '.advice-image',
      '.location-service-card', '.location-card-grid article', '.location-reason-grid article', '.location-region',
      '.content-card', '.content-panel', '.link-card', '.content-group h3',
      '.info-sections article', '.section-head', '.source-copy h2', '.location-section h2', '.group-heading'
    ].join(','));

    // Stagger only siblings entering together. Text stays visible if observation is unavailable.
    // What the first page already shows must not vanish and fade in again.
    let onScreen = this.takingOver;
    this.revealObserver = new IntersectionObserver(entries => {
      const counts = new Map<Element, number>();
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const item = entry.target as HTMLElement;
        const parent = item.parentElement;
        this.revealObserver?.unobserve(item);
        if (onScreen || !parent || item.matches(':focus-within')) continue;
        const index = counts.get(parent) ?? 0;
        counts.set(parent, index + 1);
        item.style.setProperty('--reveal-delay', Math.min(index, 3) * 55 + 'ms');
        item.classList.add('scroll-reveal');
      }
      onScreen = false;
    }, { rootMargin: '0px 0px -12px 0px' });
    items.forEach(item => this.revealObserver?.observe(item));
  }

  get quotePath(): string {
    return this.pageHasQuote ? this.router.url.split(/[?#]/)[0] : '/content/contact-us';
  }

  @ViewChild('header') private header!: ElementRef<HTMLElement>;
  @ViewChild('navLinks') private navLinks!: ElementRef<HTMLElement>;
  @ViewChild('marker') private marker!: ElementRef<HTMLElement>;
  @ViewChild('menuToggle') private menuToggle!: ElementRef<HTMLButtonElement>;
  @ViewChild('resultGrid') private resultGrid?: ElementRef<HTMLElement>;
  @ViewChild('back') private back?: ElementRef<HTMLButtonElement>;
  @ViewChild('quickFind') private quickFind?: ElementRef<HTMLInputElement>;
  @ViewChild('search') private search?: ElementRef<HTMLInputElement>;
  @ViewChild('allPages') private allPages?: ElementRef<HTMLAnchorElement>;

  readonly footerGroups = footerGroups;
  readonly licenceNumber = licenceNumber;
  readonly abn = abn;
  readonly navigation: NavigationLink[] = [
    { label: 'Home', path: '/', icon: 'm2 11 10-8 10 8M5 9v12h5v-7h4v7h5V9' },
    { label: 'Services', photo: '/assets/navigation/inspection.webp' },
    { label: 'Locations', photo: '/assets/navigation/yarra.webp' },
    { label: 'Residential', path: '/services/residential-pest-control',
      icon: 'M13 14a6 6 0 1 0-3-3L3 18v3h4v-3h3v-2zM16 7a1 1 0 1 0 2 0 1 1 0 1 0-2 0' },
    { label: 'Commercial', icon: 'M3 21h18M5 21V3h10v18m0-11h5v11M8.5 7h.1m3 0h.1m-3.2 4h.1m3 0h.1M9 21v-6h2v6' },
    { label: 'Resources', icon: 'M12 6c-2-2-5-3-9-3v15c4 0 7 1 9 3 2-2 5-3 9-3V3c-4 0-7 1-9 3zM12 6v15' }
  ];
  // Keyboard order follows the two illustrated directories, then the rows.
  readonly mobileNavigation = [
    ...this.navigation.filter(link => link.photo),
    ...this.navigation.filter(link => !link.photo)
  ];
  private swipeStart?: Touch;
  current = '';
  mobileOpen = false;
  directory?: Directory;
  selectedGroup = 0;
  query = '';
  results: DirectoryLink[] = [];
  private markerObserver?: ResizeObserver;
  resultPage = 0;
  private pageSize = 0;
  private fitFrame = 0;

  get searching(): boolean {
    return this.mobileOpen && !this.directory && !!this.query.trim();
  }

  get visibleResults(): DirectoryLink[] {
    if (!this.pageSize) return this.results;
    const start = this.resultPage * this.pageSize;
    return this.results.slice(start, start + this.pageSize);
  }

  get pageCount(): number {
    return this.pageSize ? Math.ceil(this.results.length / this.pageSize) : 1;
  }

  // Measure after the category buttons wrap and when the on-screen keyboard changes the viewport.
  private readonly fitResults = (): void => {
    if (!this.mobileOpen || !(this.directory || this.searching)) return;
    cancelAnimationFrame(this.fitFrame);
    this.fitFrame = requestAnimationFrame(() => {
      const grid = this.resultGrid?.nativeElement;
      const nav = grid?.closest('nav');
      if (!grid || !nav) return;
      const style = getComputedStyle(grid);
      const columns = Number(style.getPropertyValue('--columns'));
      const rowHeight = parseFloat(style.getPropertyValue('--row-height'));
      const viewportHeight = window.visualViewport?.height ?? window.innerHeight;
      const controlsHeight = grid.getBoundingClientRect().top - nav.getBoundingClientRect().top;
      const room = viewportHeight - this.header.nativeElement.offsetHeight - controlsHeight
        - parseFloat(getComputedStyle(nav).paddingBottom) - 4;
      const fits = Math.ceil(this.results.length / columns) * rowHeight <= room;
      // Leave one row for the page controls only when needed.
      const rows = Math.max(1, Math.floor(room / rowHeight) - 1);
      this.pageSize = fits ? 0 : columns * rows;
      this.resultPage = Math.min(this.resultPage, this.pageCount - 1);
    });
  };

  private setCurrentPage(): void {
    const path = this.router.url.split(/[?#]/)[0];
    const slug = path.split('/').pop() ?? '';
    if (path === '/') this.current = 'Home';
    else if (slug === 'residential-pest-control') this.current = 'Residential';
    else if (slug.startsWith('commercial-')) this.current = 'Commercial';
    else if (resourceSlugs.has(slug)) this.current = 'Resources';
    else if (path.startsWith('/service-areas/') || slug === 'service-areas') this.current = 'Locations';
    else if (path === '/services' || serviceSlugs.has(slug)) this.current = 'Services';
    else this.current = '';
  }

  moveMarker(target: EventTarget | null): void {
    if (this.mobileOpen) return;
    const item = target instanceof HTMLElement ? target : undefined;
    this.marker.nativeElement.style.transform =
      `translateX(${item?.offsetLeft ?? 0}px) scaleX(${item?.offsetWidth ?? 0})`;
  }

  restoreMarker(): void {
    const index = this.navigation.findIndex(link => link.label === (this.directory?.title ?? this.current));
    this.moveMarker(index < 0 ? null : this.navLinks.nativeElement.children.item(index));
  }

  toggleMobile(): void {
    if (this.mobileOpen) this.closeNavMenus();
    else {
      this.mobileOpen = true;
      this.menu.open.set(true);
    }
  }

  toggleDirectory(title: string): void {
    if (this.directory?.title === title) return this.closeDirectory();
    this.pageSize = 0;
    this.directory = directories.find(menu => menu.title === title);
    this.menu.open.set(!!this.directory || this.mobileOpen);
    this.query = '';
    this.selectGroup(0);
    this.restoreMarker();
    // Move focus into the directory without bringing up a touch keyboard.
    if (this.mobileOpen) {
      requestAnimationFrame(() => this.back?.nativeElement.focus({ preventScroll: true }));
    } else if (window.matchMedia('(pointer: fine)').matches) {
      requestAnimationFrame(() => (this.search ?? this.allPages)?.nativeElement.focus({ preventScroll: true }));
    }
  }

  selectGroup(index: number): void {
    this.selectedGroup = index;
    this.results = this.directory?.groups[index].links ?? [];
    this.resultPage = 0;
    this.fitResults();
  }

  filterDirectory(value: string): void {
    this.query = value;
    const normalise = (text: string) => text.toLowerCase().replace(/[^a-z0-9]/g, '');
    const term = normalise(value);
    if (!value.trim()) return this.selectGroup(this.selectedGroup);
    this.resultPage = 0;
    const sources = this.directory ? [this.directory] : directories;
    this.results = term ? sources.flatMap(menu => menu.groups.flatMap(group => group.links))
      .filter(link => [link.label, link.keywords ?? '', link.path.split('/').pop() ?? '']
        .some(field => normalise(field).includes(term)))
      .sort((a, b) => Number(normalise(b.label).startsWith(term)) - Number(normalise(a.label).startsWith(term))) : [];
    this.fitResults();
  }

  clearQuickSearch(): void {
    this.filterDirectory('');
    this.quickFind?.nativeElement.focus({ preventScroll: true });
  }

  focusFirstMatch(event: Event): void {
    const link = this.resultGrid?.nativeElement.querySelector('a');
    if (!link) return;
    event.preventDefault();
    link.focus({ preventScroll: true });
  }

  beginSwipe(event: TouchEvent): void {
    this.swipeStart = this.mobileOpen && event.touches.length === 1 && !(event.target instanceof HTMLInputElement)
      ? event.touches[0] : undefined;
  }

  finishSwipe(event: TouchEvent): void {
    const start = this.swipeStart;
    this.swipeStart = undefined;
    const end = event.changedTouches[0];
    if (!start || !end || end.clientX - start.clientX < 80 || Math.abs(end.clientY - start.clientY) > 40) return;
    if (this.directory) this.closeDirectory();
    else this.clearQuickSearch();
  }

  openFirstMatch(): void {
    if (!this.results.length || !this.query.trim()) return;
    this.router.navigateByUrl(this.visibleResults[0].path);
    this.closeNavMenus();
  }

  closeDirectory(): void {
    const items = this.mobileOpen ? this.mobileNavigation : this.navigation;
    const index = items.findIndex(link => link.label === this.directory?.title);
    this.query = '';
    this.directory = undefined;
    this.menu.open.set(this.mobileOpen);
    this.restoreMarker();
    requestAnimationFrame(() => this.navLinks.nativeElement.querySelectorAll<HTMLElement>('.nav-item')[index]?.focus({ preventScroll: true }));
  }

  closeNavMenus(): void {
    this.directory = undefined;
    this.query = '';
    this.mobileOpen = false;
    this.menu.open.set(false);
    if (this.navLinks) this.restoreMarker();
  }

  @HostListener('document:focusin', ['$event'])
  closeOnFocusOut(event: FocusEvent): void {
    if ((this.directory || this.mobileOpen) && !this.header.nativeElement.contains(event.target as Node)) this.closeNavMenus();
  }

  @HostListener('document:keydown.escape', ['$event'])
  closeMenusOnEscape(event: KeyboardEvent): void {
    if (this.searching) {
      event.preventDefault();
      this.clearQuickSearch();
    } else if (this.directory) {
      event.preventDefault();
      this.closeDirectory();
    } else if (this.mobileOpen) {
      this.closeNavMenus();
      this.menuToggle.nativeElement.focus({ preventScroll: true });
    }
  }
}
