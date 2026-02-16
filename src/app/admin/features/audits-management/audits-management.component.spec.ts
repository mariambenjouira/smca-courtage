import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AuditsManagementComponent } from './audits-management.component';

describe('AuditsManagementComponent', () => {
  let component: AuditsManagementComponent;
  let fixture: ComponentFixture<AuditsManagementComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AuditsManagementComponent]
    });
    fixture = TestBed.createComponent(AuditsManagementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
