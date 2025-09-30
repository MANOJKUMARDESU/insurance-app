import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AuditRecordsComponent } from './audit-records.component';

describe('AuditRecordsComponent', () => {
  let component: AuditRecordsComponent;
  let fixture: ComponentFixture<AuditRecordsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AuditRecordsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AuditRecordsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
