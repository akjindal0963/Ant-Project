import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, withInMemoryScrolling, withRouterConfig } from '@angular/router';
import { AppComponent } from './app/app.component';
import { loadHome, routes } from './app/app.routes';
import { houseImage } from './app/home/inspection-media';

// Start both requests during bootstrap only for homepage visits. The router
// shares the browser's module cache and handles any failed navigation.
if (location.pathname === '/') {
  void loadHome().catch(() => undefined);
  const preload = document.createElement('link');
  preload.rel = 'preload';
  preload.as = 'image';
  preload.href = houseImage();
  document.head.append(preload);
}

const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
if (navigation?.type === 'reload') {
  history.scrollRestoration = 'manual';
  if (location.hash) history.replaceState(history.state, '', `${location.pathname}${location.search}`);
  window.scrollTo(0, 0);
}

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(
      routes,
      withRouterConfig({ onSameUrlNavigation: 'reload' }),
      withInMemoryScrolling({ anchorScrolling: 'enabled', scrollPositionRestoration: 'top' })
    )
  ]
}).catch(err => console.error(err));
