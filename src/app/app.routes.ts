import { movedPages } from './hidden-services';
import { Routes } from '@angular/router';
import { resolvePage } from './page-content/page-loaders';
import { hiddenServices } from './hidden-services';
import { SiteLayoutComponent } from './site-layout/site-layout.component';

export const loadHome = () => import('./home/home.component').then(m => m.HomeComponent);

// Reference pages whose address stays the same apart from the folder and ending.
const businessPages = ['restaurant', 'warehouse', 'childcare', 'school', 'office-retail', 'property-manager', 'hotel', 'food-manufacturing']
  .map(industry => `commercial-${industry}-pest-control`);
const advicePages = ['pest-protection-plans', 'service-commitment', 'pest-control-guides', 'pest-control-cost-guide',
  'how-often-pest-control', 'prepare-for-pest-control', 'early-signs-termites'];
/** Where each page folded into another one now opens. */
const movedRoutes = Object.entries(movedPages).flatMap(([from, to]) => {
  const redirectTo = to === 'pricing' ? to : to === 'faqs' ? `content/${to}` : `services/${to}`;
  return [`content/${from}`, `${from}.html`, from].map(path => ({ path, redirectTo, pathMatch: 'full' as const }));
});

export const routes: Routes = [
  // Outside the site layout: the page behind the business card's QR code is just its four buttons.
  { path: 'connect', loadComponent: () => import('./connect/connect.component').then(m => m.ConnectComponent) },
  { path: '', component: SiteLayoutComponent, children: [
    // Services not offered yet: every address they had opens the services page.
    ...hiddenServices.flatMap(slug => ['services/', 'content/', ''].map(folder => (
      { path: folder + slug, redirectTo: 'services', pathMatch: 'full' as const }))),
    { path: '', loadComponent: loadHome, title: 'Pest Control Melbourne | A1 Termite & Pest Control' },
    { path: 'ants.html', redirectTo: 'services/ant-control', pathMatch: 'full' },
    { path: 'index.html', redirectTo: '', pathMatch: 'full' },
    { path: 'services.html', redirectTo: 'services', pathMatch: 'full' },
    { path: 'locations.html', redirectTo: 'content/service-areas', pathMatch: 'full' },
    { path: 'pest-control-melton.html', redirectTo: 'service-areas/melton', pathMatch: 'full' },
    { path: 'pest-control-caroline-springs.html', redirectTo: 'service-areas/caroline-springs', pathMatch: 'full' },
    { path: 'pest-control-tarneit.html', redirectTo: 'service-areas/tarneit', pathMatch: 'full' },
    { path: 'pest-control-truganina.html', redirectTo: 'service-areas/truganina', pathMatch: 'full' },
    { path: 'pest-control-werribee.html', redirectTo: 'service-areas/werribee', pathMatch: 'full' },
    ...['point-cook', 'hoppers-crossing', 'sunshine', 'craigieburn', 'epping', 'reservoir', 'bundoora', 'preston', 'thomastown', 'south-morang', 'box-hill', 'doncaster', 'ringwood', 'blackburn', 'glen-waverley', 'bayswater', 'dandenong', 'clayton', 'cranbourne', 'berwick', 'pakenham', 'frankston', 'melbourne-cbd', 'richmond', 'carlton', 'brunswick', 'southbank', 'port-melbourne'].map(slug => ({ path: `pest-control-${slug}.html`, redirectTo: `service-areas/${slug}`, pathMatch: 'full' as const })),
    ...businessPages.map(slug => ({ path: `${slug}.html`, redirectTo: `services/${slug}`, pathMatch: 'full' as const })),
    ...movedRoutes,
    ...advicePages.map(slug => ({ path: `${slug}.html`, redirectTo: `content/${slug}`, pathMatch: 'full' as const })),
    { path: 'pest-control-pricing.html', redirectTo: 'pricing', pathMatch: 'full' },
    { path: 'pest-control-:slug.html', loadComponent: () => import('./locations/location-page.component').then(m => m.LocationPageComponent) },
    { path: 'bed-bug-control.html', redirectTo: 'content/bed-bug-control', pathMatch: 'full' },
    { path: 'cockroach-control.html', redirectTo: 'content/cockroach-control', pathMatch: 'full' },
    { path: 'rodent-control.html', redirectTo: 'content/rodent-control', pathMatch: 'full' },
    { path: 'spider-control.html', redirectTo: 'content/spider-control', pathMatch: 'full' },
    { path: 'silverfish-control.html', redirectTo: 'content/silverfish-control', pathMatch: 'full' },
    { path: 'carpet-beetle-control.html', redirectTo: 'content/carpet-beetle-control', pathMatch: 'full' },
    { path: 'end-of-lease-pest-control.html', redirectTo: 'content/end-of-lease-pest-control', pathMatch: 'full' },
    { path: 'flea-and-tick-control.html', redirectTo: 'content/flea-control', pathMatch: 'full' },
    { path: 'wasp-removal.html', redirectTo: 'content/wasp-control', pathMatch: 'full' },
    { path: 'bee-removal.html', redirectTo: 'content/bee-management', pathMatch: 'full' },
    { path: 'possum-removal.html', redirectTo: 'content/possum-management', pathMatch: 'full' },
    { path: 'termite-inspection.html', redirectTo: 'content/termite-inspections', pathMatch: 'full' },
    { path: 'faqs.html', redirectTo: 'content/faqs', pathMatch: 'full' },
    { path: 'about-us.html', redirectTo: 'content/about-us', pathMatch: 'full' },
    { path: 'contact-us.html', redirectTo: 'content/contact-us', pathMatch: 'full' },
    { path: 'general-pest-control.html', redirectTo: 'services/general-pest-control', pathMatch: 'full' },
    { path: 'millipede-control.html', redirectTo: 'services/millipede-control', pathMatch: 'full' },
    { path: 'pre-purchase-timber-pest-inspection.html', redirectTo: 'services/pre-purchase-inspection', pathMatch: 'full' },
    { path: 'privacy.html', redirectTo: 'privacy-policy', pathMatch: 'full' },
    { path: 'terms.html', redirectTo: 'content/terms-and-conditions', pathMatch: 'full' },
    { path: 'residential-pest-control.html', redirectTo: 'content/residential-pest-control', pathMatch: 'full' },
    { path: 'commercial-pest-control.html', redirectTo: 'content/commercial-pest-control', pathMatch: 'full' },
    { path: 'image-credits.html', loadComponent: () => import('./image-credits/image-credits.component').then(m => m.ImageCreditsComponent) },
    { path: 'image-credits', loadComponent: () => import('./image-credits/image-credits.component').then(m => m.ImageCreditsComponent) },
    { path: 'services', pathMatch: 'full', loadComponent: () => import('./services/services-index.component').then(m => m.ServicesIndexComponent), title: 'Pest Control Services Melbourne | A1 Termite & Pest Control' },
    { path: 'service-areas', redirectTo: 'content/service-areas', pathMatch: 'full' },
    { path: 'service-areas/:slug', loadComponent: () => import('./locations/location-page.component').then(m => m.LocationPageComponent) },
    { path: 'content/home', redirectTo: '', pathMatch: 'full' },
    { path: 'content/privacy-policy', redirectTo: 'privacy-policy', pathMatch: 'full' },
    { path: 'content/:slug', loadComponent: () => import('./source-content/source-content-page.component').then(m => m.SourceContentPageComponent), resolve: { page: resolvePage } },
    { path: 'services/:slug', loadComponent: () => import('./source-content/source-content-page.component').then(m => m.SourceContentPageComponent), resolve: { page: resolvePage } },
    { path: 'about', redirectTo: 'content/about-us', pathMatch: 'full' },
    { path: 'pricing', loadComponent: () => import('./source-content/source-content-page.component').then(m => m.SourceContentPageComponent), data: { slug: 'pricing' }, resolve: { page: resolvePage } },
    { path: 'privacy-policy', loadComponent: () => import('./source-content/source-content-page.component').then(m => m.SourceContentPageComponent), data: { slug: 'privacy-policy' }, resolve: { page: resolvePage } },
    { path: 'contact', redirectTo: 'content/contact-us', pathMatch: 'full' },
    { path: 'privacy', redirectTo: 'privacy-policy', pathMatch: 'full' },
    { path: 'terms', redirectTo: 'content/terms-and-conditions', pathMatch: 'full' },
    { path: 'about-us', redirectTo: 'content/about-us', pathMatch: 'full' },
    { path: 'general-pest-control', redirectTo: 'content/general-pest-control', pathMatch: 'full' },
    { path: 'residential-pest-control', redirectTo: 'content/residential-pest-control', pathMatch: 'full' },
    { path: 'commercial-pest-control', redirectTo: 'content/commercial-pest-control', pathMatch: 'full' },
    { path: 'ant-control', redirectTo: 'services/ant-control', pathMatch: 'full' },
    { path: 'cockroach-control', redirectTo: 'content/cockroach-control', pathMatch: 'full' },
    { path: 'rodent-control', redirectTo: 'content/rodent-control', pathMatch: 'full' },
    { path: 'spider-control', redirectTo: 'content/spider-control', pathMatch: 'full' },
    { path: 'bed-bug-control', redirectTo: 'content/bed-bug-control', pathMatch: 'full' },
    { path: 'flea-control', redirectTo: 'content/flea-control', pathMatch: 'full' },
    { path: 'wasp-control', redirectTo: 'content/wasp-control', pathMatch: 'full' },
    { path: 'bee-management', redirectTo: 'content/bee-management', pathMatch: 'full' },
    { path: 'silverfish-control', redirectTo: 'content/silverfish-control', pathMatch: 'full' },
    { path: 'carpet-beetle-control', redirectTo: 'content/carpet-beetle-control', pathMatch: 'full' },
    { path: 'carpet-moth-control', redirectTo: 'content/carpet-moth-control', pathMatch: 'full' },
    { path: 'millipede-control', redirectTo: 'content/millipede-control', pathMatch: 'full' },
    { path: 'mealybug-control', redirectTo: 'content/mealybug-control', pathMatch: 'full' },
    { path: 'possum-management', redirectTo: 'content/possum-management', pathMatch: 'full' },
    { path: 'termite-inspections', redirectTo: 'content/termite-inspections', pathMatch: 'full' },
    { path: 'termite-treatment', redirectTo: 'content/termite-treatment', pathMatch: 'full' },
    { path: 'termite-prevention', redirectTo: 'content/termite-prevention', pathMatch: 'full' },
    { path: 'termite-barriers', redirectTo: 'content/termite-barriers', pathMatch: 'full' },
    { path: 'pre-purchase-inspection', redirectTo: 'content/pre-purchase-inspection', pathMatch: 'full' },
    { path: 'end-of-lease-pest-control', redirectTo: 'content/end-of-lease-pest-control', pathMatch: 'full' },
    { path: 'faqs', redirectTo: 'content/faqs', pathMatch: 'full' },
    { path: 'contact-us', redirectTo: 'content/contact-us', pathMatch: 'full' },
    { path: 'terms-and-conditions', redirectTo: 'content/terms-and-conditions', pathMatch: 'full' },
    { path: ':slug.html', loadComponent: () => import('./source-content/source-content-page.component').then(m => m.SourceContentPageComponent), resolve: { page: resolvePage } },
    { path: '**', loadComponent: () => import('./info-pages/info-page.component').then(m => m.InfoPageComponent), data: { pageKey: 'not-found' } }
  ] },
];
