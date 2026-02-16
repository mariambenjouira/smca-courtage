import { Component, OnInit } from '@angular/core';
import { SeoService } from 'src/app/core/services/seo.service';

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css']
})
export class AboutComponent implements OnInit {

  constructor(private seoService: SeoService) { }

  ngOnInit(): void {
    this.seoService.setPageMetadata(
      'À Propos - SMCA Courtage',
      'Découvrez SMCA, cabinet de courtage en assurance agréé avec 27 ans d\'expérience. Notre mission, nos valeurs et notre engagement.',
      'à propos SMCA, courtier assurance tunisie, expérience courtage'
    );
  }
}
