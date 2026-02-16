import { Component, OnInit } from '@angular/core';
import { SeoService } from 'src/app/core/services/seo.service';

@Component({
  selector: 'app-insurance-damage',
  templateUrl: './insurance-damage.component.html',
  styleUrls: ['./insurance-damage.component.css']
})
export class InsuranceDamageComponent implements OnInit {

  constructor(private seoService: SeoService) { }

  ngOnInit(): void {
    this.seoService.setPageMetadata(
      'Assurances Dommages - SMCA Courtage',
      'Découvrez nos solutions d\'assurances dommages : automobile, multirisques, transport, crédit, tous risques chantier.',
      'assurance dommages, assurance automobile, multirisques, transport, chantier'
    );
  }
}
