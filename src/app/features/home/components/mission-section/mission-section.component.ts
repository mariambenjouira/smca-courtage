import { Component } from '@angular/core';

@Component({
  selector: 'app-mission-section',
  templateUrl: './mission-section.component.html',
  styleUrls: ['./mission-section.component.css']
})
export class MissionSectionComponent {
  mission = {
    title: 'SMCA, votre courtier conseil au service de ses clients.',
    description: 'Nous nous engageons à étudier, anticiper, négocier et accompagner nos clients dans le respect des règles d\'éthique et de déontologie.'
  };
}
