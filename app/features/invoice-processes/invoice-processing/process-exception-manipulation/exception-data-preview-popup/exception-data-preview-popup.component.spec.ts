import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExceptionDataPreviewPopupComponent } from './exception-data-preview-popup.component';

describe('ExceptionDataPreviewPopupComponent', () => {
  let component: ExceptionDataPreviewPopupComponent;
  let fixture: ComponentFixture<ExceptionDataPreviewPopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ExceptionDataPreviewPopupComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ExceptionDataPreviewPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
