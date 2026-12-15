import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { serviceAreas } from './locations.data';

@Component({
  selector: 'app-locations-index',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './locations-index.component.html',
  styleUrl: './locations.component.scss'
})
export class LocationsIndexComponent {
  areas = serviceAreas;
}
