import { Component } from '@angular/core';

@Component({
  selector: 'app-who-we-are',
  templateUrl: './who-we-are.component.html',
  styleUrls: ['./who-we-are.component.css']
})
export class WhoWeAreComponent {
  content = {
    title: 'Qui sommes-nous ?',
    description: 'SMCA est un cabinet de courtage en assurance agréé, disposant de 27 ans d\'expérience dans le domaine des assurances.',
    details: 'Depuis son agrément, SMCA a conclu des conventions de courtage avec les principales compagnies d\'assurance de dommages et de personnes, dont une spécialisée en assurance TAKAFUL.'
  };
}
