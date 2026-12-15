import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./site-layout/site-layout.component').then(m => m.SiteLayoutComponent), children: [
    { path: '', loadComponent: () => import('./home/home.component').then(m => m.HomeComponent), title: 'Pest Control Melbourne | A1 Termite & Pest Control' },
    { path: 'services/ant-control', loadComponent: () => import('./ant-page/ant-page.component').then(m => m.AntPageComponent), title: 'Ant Pest Control Melbourne | Ant Treatment | A1' },
    { path: 'ants.html', redirectTo: 'services/ant-control', pathMatch: 'full' },
    { path: 'services', pathMatch: 'full', loadComponent: () => import('./services/services-index.component').then(m => m.ServicesIndexComponent), title: 'Pest Control Services | A1 Termite & Pest Control' },
    { path: 'service-areas', pathMatch: 'full', loadComponent: () => import('./locations/locations-index.component').then(m => m.LocationsIndexComponent), title: 'Melbourne Pest Control Service Areas | A1' },
    { path: 'service-areas/:slug', loadComponent: () => import('./locations/location-page.component').then(m => m.LocationPageComponent) },
    { path: 'services/:slug', loadComponent: () => import('./service-page/service-page.component').then(m => m.ServicePageComponent) },
    { path: 'about', loadComponent: () => import('./info-pages/info-page.component').then(m => m.InfoPageComponent), data: { pageKey: 'about' } },
    { path: 'pricing', loadComponent: () => import('./info-pages/info-page.component').then(m => m.InfoPageComponent), data: { pageKey: 'pricing' } },
    { path: 'contact', loadComponent: () => import('./info-pages/info-page.component').then(m => m.InfoPageComponent), data: { pageKey: 'contact' } },
    { path: 'privacy', loadComponent: () => import('./info-pages/info-page.component').then(m => m.InfoPageComponent), data: { pageKey: 'privacy' } },
    { path: 'terms', loadComponent: () => import('./info-pages/info-page.component').then(m => m.InfoPageComponent), data: { pageKey: 'terms' } },
    { path: '**', loadComponent: () => import('./info-pages/info-page.component').then(m => m.InfoPageComponent), data: { pageKey: 'not-found' } }
  ] },
];
