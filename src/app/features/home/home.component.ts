import { Component, OnInit } from '@angular/core';
import { SeoService } from 'src/app/core/services/seo.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {

  constructor(private seoService: SeoService) { }

  ngOnInit(): void {
    this.seoService.setPageMetadata(
      'SMCA Courtage - Courtier Conseil en Assurances',
      '27 ans d\'expérience au service de votre protection et de votre performance. Courtier en assurances dommages et personnes en Tunisie.',
      'courtage assurance, assurance tunisie, assurance dommages, assurance personnes, SMCA'
    );
  }
}
