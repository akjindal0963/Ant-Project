import { DOCUMENT } from '@angular/common';
import { inject, Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { Router } from '@angular/router';

const site = 'https://a1termiteandpestcontrol.com.au';

/** Sets what search engines read about a page: its title, summary and one official address. */
@Injectable({ providedIn: 'root' })
export class PageHeadService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly router = inject(Router);
  private readonly head = inject(DOCUMENT).head;

  describe(title: string, description: string): void {
    this.title.setTitle(title);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.removeTag('name="robots"');
    const link = this.officialAddress ?? this.head.appendChild(this.head.ownerDocument.createElement('link'));
    link.setAttribute('rel', 'canonical');
    link.setAttribute('href', site + this.router.url.split(/[?#]/)[0]);
  }

  /** For an address with nothing behind it. Search engines are asked to leave it out. */
  describeMissing(title: string, description: string): void {
    this.describe(title, description);
    this.meta.updateTag({ name: 'robots', content: 'noindex' });
    this.officialAddress?.remove();
  }

  private get officialAddress(): Element | null {
    return this.head.querySelector('link[rel="canonical"]');
  }
}
