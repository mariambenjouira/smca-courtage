import { Component, OnInit } from '@angular/core';
import { SeoService } from 'src/app/core/services/seo.service';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent implements OnInit {

  constructor(private seoService: SeoService) { }

  ngOnInit(): void {
    this.seoService.setPageMetadata(
      'Contact - SMCA Courtage',
      'Contactez SMCA Courtage pour toute demande d\'information ou de devis. Nous sommes à votre écoute.',
      'contact SMCA, devis assurance, courtier tunisie contact'
    );
  }
}
