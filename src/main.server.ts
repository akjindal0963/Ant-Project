import { mergeApplicationConfig } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideServerRendering } from '@angular/platform-server';
import { AppComponent } from './app/app.component';
import { appConfig } from './app/app.config';

// Used only while building, to write each page in prerender-routes.txt out as finished HTML.
const config = mergeApplicationConfig(appConfig, { providers: [provideServerRendering()] });

export default () => bootstrapApplication(AppComponent, config);
