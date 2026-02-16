import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-cta-button',
  templateUrl: './cta-button.component.html',
  styleUrls: ['./cta-button.component.css']
})
export class CtaButtonComponent {
  @Input() text: string = 'En savoir plus';
  @Input() route: string = '/contact';
  @Input() variant: 'primary' | 'secondary' | 'outline' = 'primary';
  @Input() icon: string = '';
  @Input() size: 'small' | 'medium' | 'large' = 'medium';
  @Input() fullWidth: boolean = false;
}
