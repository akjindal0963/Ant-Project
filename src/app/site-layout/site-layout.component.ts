import { AfterViewInit, Component, ElementRef, HostListener, inject, NgZone, OnDestroy, ViewChild } from '@angular/core';
import { DOCUMENT, ViewportScroller } from '@angular/common';
import { NavigationEnd, NavigationStart, Router, RouterLink, RouterOutlet, Scroll } from '@angular/router';
import { ReviewsComponent } from '../reviews/reviews.component';
import { QuoteHelperComponent } from '../quote-helper/quote-helper.component';
import { abn, licenceNumber } from '../business-details';
import { serviceGroups, serviceList } from '../service-page/service-list';
import { serviceCount } from '../page-content/service-categories';
import { areaList, serviceAreaGroups } from '../locations/area-list';
import { loadSuburbs, matchingSuburbs, readSearch, simplify, Suburb } from '../page-content/suburb-search';
import { filter, Subscription } from 'rxjs';
import { commercialPages, DirectoryLink, resourcePages } from './menu-pages';
import { MenuVisibility } from './menu-visibility';

type NavigationLink = {
  label: string;
  /** Links without a path open the directory of the same name. */
  path?: string;
  /** Shown as a picture tile in the mobile menu. The other links are rows. */
  photo?: string;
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
    title: 'Locations', all: 'All Melbourne service areas', path: '/content/service-areas', prompt: 'Search suburb or postcode',
    groups: serviceAreaGroups.map(region => ({
      title: region,
      short: { 'Western suburbs': 'West', 'Northern suburbs': 'North', 'Eastern suburbs': 'East',
        'South-eastern suburbs': 'South east', 'Inner Melbourne': 'Inner' }[region],
      links: areaList.filter(area => area.region === region).map(area => ({
        label: area.name, path: '/service-areas/' + area.slug, keywords: region, postcode: area.postcode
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
    { label: `View all ${serviceCount} services`, path: '/services' }
  ] },
  { title: 'Commercial', links: [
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
    { label: 'Service areas', path: '/content/service-areas' },
    { label: 'Privacy policy', path: '/privacy-policy' },
    { label: 'Terms & conditions', path: '/terms' },
    { label: 'Image credits', path: '/image-credits' }
  ] }
];

@Component({ selector: 'app-site-layout', standalone: true, imports: [RouterOutlet, RouterLink, QuoteHelperComponent, ReviewsComponent], templateUrl: './site-layout.component.html', styleUrl: './site-layout.component.scss' })
export class SiteLayoutComponent implements AfterViewInit, OnDestroy {
  private quoteFrame = 0;
  private lastPage?: string;
  private pageChanged = false;
  /** Pages without a quote form of their own send visitors to the contact page. */
  private pageHasQuote = true;
  private navigationSubscription: Subscription;
  private readonly document = inject(DOCUMENT);
  /** There is no window while the build writes the pages out as HTML. */
  private readonly inBrowser = typeof window !== 'undefined';
  /** The first page is already on screen, and perhaps being read, when the app takes it over. */
  private takingOver = this.inBrowser && !!document.querySelector('[ng-server-context]') && !inject(Router).navigated;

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
        if (this.pageChanged) this.lookForQuote();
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
    this.lookForQuote();
  }

  private readonly onBreakpoint = () => this.closeNavMenus();

  ngOnDestroy(): void {
    this.navigationSubscription.unsubscribe();
    if (!this.inBrowser) return;
    cancelAnimationFrame(this.fitFrame);
    this.markerObserver?.disconnect();
    this.menu.open.set(false);
    cancelAnimationFrame(this.quoteFrame);
  }

  /** Once the new page is drawn. */
  private lookForQuote(): void {
    if (!this.inBrowser) return;
    cancelAnimationFrame(this.quoteFrame);
    this.zone.runOutsideAngular(() => this.quoteFrame = requestAnimationFrame(() => this.checkForQuote()));
  }

  private checkForQuote(): void {
    const found = !!this.document.getElementById('quote');
    if (found !== this.pageHasQuote) this.zone.run(() => this.pageHasQuote = found);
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
    { label: 'Home', path: '/' },
    { label: 'Services', photo: '/assets/navigation/inspection.webp' },
    { label: 'Locations', photo: '/assets/navigation/yarra.webp' },
    { label: 'Residential', path: '/services/residential-pest-control' },
    { label: 'Commercial' },
    { label: 'Resources' }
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
  private suburbs?: Suburb[];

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
    if (!value.trim()) return this.selectGroup(this.selectedGroup);
    this.resultPage = 0;
    const term = simplify(value);
    const starts = (link: DirectoryLink) => simplify(link.label).startsWith(term) || !!(link.postcode ?? link.suburb)?.startsWith(term);
    const pages = (this.directory ? [this.directory] : directories).filter(menu => menu.title !== 'Locations')
      .flatMap(menu => menu.groups.flatMap(group => group.links))
      .filter(link => term && [link.label, link.keywords ?? '', link.path.split('/').pop() ?? ''].some(field => simplify(field).includes(term)));
    const places = !this.directory || this.directory.title === 'Locations' ? this.findPlaces(value) : [];
    this.results = [...pages, ...places].sort((a, b) => Number(starts(b)) - Number(starts(a)));
    this.fitResults();
  }

  /** Every suburb A1 services, by name or postcode. Those without a page of their own open the suburb search. */
  private findPlaces(value: string): DirectoryLink[] {
    const { name, postcode } = readSearch(value);
    const withPage = directories.find(menu => menu.title === 'Locations')!.groups.flatMap(group => group.links);
    // "west" or "inner" lists the suburb pages of that region.
    const region = name.length > 2 ? withPage.filter(link => simplify(link.keywords!).startsWith(name)) : [];
    if (!this.suburbs) {
      // The list comes with the first search. Until then, the suburbs with a page answer.
      void loadSuburbs().then(list => {
        this.suburbs = list;
        if (this.query.trim()) this.filterDirectory(this.query);
      }, () => { /* The suburbs with a page keep working without it. */ });
      return withPage.filter(link => name ? simplify(link.label).startsWith(name) : link.postcode!.startsWith(postcode));
    }
    if (name.length + postcode.length < 2) return withPage.filter(link => name && simplify(link.label).startsWith(name));
    const found = matchingSuburbs(this.suburbs, value).map((suburb): DirectoryLink => {
      const page = withPage.find(link => link.path === '/service-areas/' + suburb.slug);
      return page ?? { label: suburb.name, path: '/content/service-areas', postcode: suburb.postcodes[0], suburb: suburb.name };
    }).sort((a, b) => Number(!!a.suburb) - Number(!!b.suburb));
    if (!name && postcode.length === 4 && found.length > 1) {
      found.unshift({ label: `All suburbs in ${postcode}`, path: '/content/service-areas', suburb: postcode });
    }
    return [...new Set([...found.slice(0, 24), ...region])];
  }

  get searchingSuburbs(): boolean {
    return this.directory?.title === 'Locations' || /^\s*\d/.test(this.query);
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
    const { path, suburb } = this.visibleResults[0];
    void this.router.navigate([path], suburb ? { queryParams: { suburb }, fragment: 'suburb-checker' } : {});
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
