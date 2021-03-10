import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReclassifyUnhandledDataDialogComponent } from './reclassify-unhandled-data-dialog.component';

describe('ReclassifyUnhandledDataDialogComponent', () => {
  let component: ReclassifyUnhandledDataDialogComponent;
  let fixture: ComponentFixture<ReclassifyUnhandledDataDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ReclassifyUnhandledDataDialogComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ReclassifyUnhandledDataDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
