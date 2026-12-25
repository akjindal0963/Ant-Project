import { ChangeDetectionStrategy, Component } from '@angular/core';
import { abn, licenceNumber } from '../business-details';

/** The licence and business number, drawn as a licence card. The section around it brings the "Certifications" heading. */
@Component({
  selector: 'app-certifications',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './certifications.component.html',
  styleUrl: './certifications.component.scss'
})
export class CertificationsComponent {
  readonly licenceNumber = licenceNumber;
  readonly abn = abn;
  readonly licenceRegister = 'https://www.health.vic.gov.au/environmental-health/find-a-licensed-pest-control-operator';
  readonly businessRegister = 'https://abr.business.gov.au/ABN/View/' + abn.replaceAll(' ', '');
}
