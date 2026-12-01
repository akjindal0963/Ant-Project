import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { serviceGroups } from '../service-page/service-pages.data';

@Component({
  selector: 'app-services-index',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './services-index.component.html',
  styleUrl: './services-index.component.scss'
})
export class ServicesIndexComponent {
  groups = serviceGroups;
}
