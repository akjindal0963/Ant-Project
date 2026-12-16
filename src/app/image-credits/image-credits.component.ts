import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  selector: 'app-image-credits',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './image-credits.component.html',
  styleUrl: './image-credits.component.scss'
})
export class ImageCreditsComponent {
  readonly images = [
    { name: 'Ochetellus glaber', file: 'Ochetellus_glaber_casent0172342_profile_1.jpg' },
    { name: 'Pheidole megacephala', file: 'Pheidole_megacephala_casent0104990_profile_1.jpg' },
    { name: 'Linepithema humile', file: 'Linepithema_humile_casent0104070_profile_1.jpg' },
    { name: 'Technomyrmex albipes', file: 'Technomyrmex_albipes_casent0055965_profile_1.jpg' },
    { name: 'Trichomyrmex destructor', file: 'Trichomyrmex_destructor_casent0010944_profile_1.jpg' },
    { name: 'Monomorium pharaonis', file: 'Monomorium_pharaonis_casent0101472_profile_1.jpg' }
  ];

  constructor(title: Title, meta: Meta) {
    title.setTitle('Image Credits | A1 Termite & Pest Control');
    meta.updateTag({ name: 'description', content: 'Credits for the Melbourne cityscape and ant specimen photography used by A1 Termite & Pest Control.' });
  }

  commonsUrl(file: string): string {
    return `https://commons.wikimedia.org/wiki/File:${file}`;
  }
}
