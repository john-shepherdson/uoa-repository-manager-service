import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VerificationRulesSearchResultsComponent } from './verification-rules-search-results.component';

describe('VerificationRulesSearchResultsComponent', () => {
  let component: VerificationRulesSearchResultsComponent;
  let fixture: ComponentFixture<VerificationRulesSearchResultsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ VerificationRulesSearchResultsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(VerificationRulesSearchResultsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
