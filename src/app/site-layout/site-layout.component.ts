import { Component } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { QuoteHelperComponent } from '../quote-helper/quote-helper.component';

@Component({ selector: 'app-site-layout', standalone: true, imports: [RouterOutlet, RouterLink, QuoteHelperComponent], templateUrl: './site-layout.component.html', styleUrl: './site-layout.component.scss' })
export class SiteLayoutComponent {
  constructor(private router: Router) {}
  get quotePath(): string {
    const path = this.router.url.split(/[?#]/)[0];
    return path.startsWith('/services/') ? path : '/';
  }
  get quoteFragment(): string {
    if (this.router.url.startsWith('/services/ant-control')) return 'ant-quote';
    return /^\/services\/[^/?#]+/.test(this.router.url) ? 'service-quote' : 'quote';
  }
}
