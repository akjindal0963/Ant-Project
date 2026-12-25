import { ApplicationConfig } from '@angular/core';
import { provideClientHydration } from '@angular/platform-browser';
import { provideRouter, withInMemoryScrolling, withRouterConfig } from '@angular/router';
import { routes } from './app.routes';

/** Shared by the browser and by the build, which writes every page out as finished HTML. */
export const appConfig: ApplicationConfig = {
  providers: [
    // The scrolling itself is done by SiteLayoutComponent, which knows the height of the header.
    provideRouter(routes, withRouterConfig({ onSameUrlNavigation: 'reload' }), withInMemoryScrolling()),
    // The app takes over the HTML a page arrives with instead of drawing it a second time.
    provideClientHydration()
  ]
};
