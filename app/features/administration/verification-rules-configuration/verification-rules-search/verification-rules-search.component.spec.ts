import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VerificationRulesSearchComponent } from './verification-rules-search.component';

describe('VerificationRulesSearchComponent', () => {
  let component: VerificationRulesSearchComponent;
  let fixture: ComponentFixture<VerificationRulesSearchComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ VerificationRulesSearchComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(VerificationRulesSearchComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
