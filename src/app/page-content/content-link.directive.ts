import { Directive, HostBinding, HostListener, Input } from '@angular/core';
import { Router } from '@angular/router';

/**
 * Lets page content store any link as plain text. Site paths and #sections go
 * through the router; phone numbers and outside addresses stay ordinary links.
 */
@Directive({ selector: 'a[contentLink]', standalone: true })
export class ContentLinkDirective {
  @Input({ required: true }) contentLink = '';

  constructor(private readonly router: Router) {}

  private get isOutside(): boolean {
    return this.contentLink.startsWith('http');
  }

  @HostBinding('attr.href') get href(): string {
    return this.contentLink.startsWith('#') ? this.router.url.split('#')[0] + this.contentLink : this.contentLink;
  }

  @HostBinding('attr.target') get target(): string | null {
    return this.isOutside ? '_blank' : null;
  }

  @HostBinding('attr.rel') get rel(): string | null {
    return this.isOutside ? 'noopener noreferrer' : null;
  }

  @HostListener('click', ['$event']) open(event: MouseEvent): void {
    const opensElsewhere = event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey;
    if (this.isOutside || this.contentLink.startsWith('tel:') || opensElsewhere) return;
    event.preventDefault();
    void this.router.navigateByUrl(this.href);
  }
}
