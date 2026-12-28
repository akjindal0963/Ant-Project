import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { abn, licenceNumber } from '../business-details';
import { PageHeadService } from '../page-head.service';

/** Opened by the QR code on the back of the business card: four things to do from a phone. */
@Component({
  selector: 'app-connect',
  standalone: true,
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './connect.component.html',
  styleUrl: './connect.component.scss'
})
export class ConnectComponent {
  readonly licenceNumber = licenceNumber;
  readonly abn = abn;

  constructor() {
    inject(PageHeadService).describe(
      'Contact Ash | A1 Termite & Pest Control',
      'Call Ash, save the contact, request a free quote or visit the A1 Termite & Pest Control website.'
    );
  }
}
