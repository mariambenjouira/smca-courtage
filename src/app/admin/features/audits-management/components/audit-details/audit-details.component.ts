import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-audit-details',
  template: `
    <div class="audit-details">
      <h3>Audit Details</h3>
      <p>Detailed audit information for ID: {{auditId}}</p>
    </div>
  `,
  styles: [`
    .audit-details {
      padding: 15px;
    }
  `]
})
export class AuditDetailsComponent implements OnInit {
  auditId: string = '';

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.auditId = params['id'];
    });
  }
}
