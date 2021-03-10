import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VerificationRulesConfigurationComponent } from './verification-rules-configuration.component';

describe('VerificationRulesConfigurationComponent', () => {
  let component: VerificationRulesConfigurationComponent;
  let fixture: ComponentFixture<VerificationRulesConfigurationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ VerificationRulesConfigurationComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(VerificationRulesConfigurationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
