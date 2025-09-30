import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AllcustomerclaimsComponent } from './allcustomerclaims.component';

describe('AllcustomerclaimsComponent', () => {
  let component: AllcustomerclaimsComponent;
  let fixture: ComponentFixture<AllcustomerclaimsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AllcustomerclaimsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AllcustomerclaimsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
