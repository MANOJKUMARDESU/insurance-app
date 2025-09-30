import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AgentcustomerclaimsComponent } from './agentcustomerclaims.component';

describe('AgentcustomerclaimsComponent', () => {
  let component: AgentcustomerclaimsComponent;
  let fixture: ComponentFixture<AgentcustomerclaimsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AgentcustomerclaimsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AgentcustomerclaimsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
