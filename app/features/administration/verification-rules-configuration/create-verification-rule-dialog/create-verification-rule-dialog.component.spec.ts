import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateVerificationRuleDialogComponent } from './create-verification-rule-dialog.component';

describe('CreateVerificationRuleDialogComponent', () => {
  let component: CreateVerificationRuleDialogComponent;
  let fixture: ComponentFixture<CreateVerificationRuleDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CreateVerificationRuleDialogComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CreateVerificationRuleDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
