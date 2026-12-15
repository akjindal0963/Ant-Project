import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-inspection',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './inspection.component.html',
  styleUrl: './inspection.component.scss'
})
export class InspectionComponent {
  readonly spots = [
    { x: 32, y: 32, title: 'Roof spaces', text: 'Gaps under the eaves can let rats and mice into the roof.', path: 'rodent-control', link: 'Rodent control' },
    { x: 44, y: 65, title: 'Doors & windows', text: 'Ant trails along frames can reveal where ants enter the house.', path: 'ant-control', link: 'Ant control' },
    { x: 79, y: 83, title: 'Foundations', text: 'Mud tubes along the edge of a slab can be a sign of termites.', path: 'termite-inspections', link: 'Termite inspections' }
  ];
  selected = this.spots[0];
  exploring = false;
  replaying = false;
  photoReady = false;
  photoFailed = false;
}
