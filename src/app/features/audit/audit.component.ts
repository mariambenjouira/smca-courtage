import { Component, OnInit } from '@angular/core';
import { SeoService } from 'src/app/core/services/seo.service';

@Component({
  selector: 'app-audit',
  templateUrl: './audit.component.html',
  styleUrls: ['./audit.component.css']
})
export class AuditComponent implements OnInit {

  constructor(private seoService: SeoService) { }

  ngOnInit(): void {
    this.seoService.setPageMetadata(
      'Audit & Conseil - SMCA Courtage',
      'Bénéficiez d\'un audit gratuit de vos assurances. Analyse, conseil et optimisation de votre protection par nos experts.',
      'audit assurance, conseil assurance, optimisation couverture'
    );
  }
}
