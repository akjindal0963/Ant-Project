import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { appConfig } from './app/app.config';
import { loadHome } from './app/app.routes';

// Start this request during bootstrap only for homepage visits. The router
// shares the browser's module cache and handles any failed navigation.
if (location.pathname === '/') void loadHome().catch(() => undefined);

bootstrapApplication(AppComponent, appConfig).catch(err => console.error(err));
