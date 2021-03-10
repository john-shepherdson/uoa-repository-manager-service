import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PreviewUnhandledDataPopupComponent } from './preview-unhandled-data-popup.component';

describe('PreviewUnhandledDataPopupComponent', () => {
  let component: PreviewUnhandledDataPopupComponent;
  let fixture: ComponentFixture<PreviewUnhandledDataPopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PreviewUnhandledDataPopupComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PreviewUnhandledDataPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
