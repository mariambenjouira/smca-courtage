import { Component, OnInit } from '@angular/core';
import { SeoService } from 'src/app/core/services/seo.service';

@Component({
  selector: 'app-insurance-person',
  templateUrl: './insurance-person.component.html',
  styleUrls: ['./insurance-person.component.css']
})
export class InsurancePersonComponent implements OnInit {

  constructor(private seoService: SeoService) { }

  ngOnInit(): void {
    this.seoService.setPageMetadata(
      'Assurances de Personnes - SMCA Courtage',
      'Solutions d\'assurances de personnes : santé, prévoyance, accidents, voyage et épargne retraite. Protection complète pour vous et vos proches.',
      'assurance santé, assurance vie, prévoyance, accidents, voyage, retraite'
    );
  }
}
