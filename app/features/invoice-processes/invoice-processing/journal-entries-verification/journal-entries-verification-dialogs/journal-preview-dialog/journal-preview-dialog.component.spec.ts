import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JournalPreviewDialogComponent } from './journal-preview-dialog.component';

describe('JournalPreviewDialogComponent', () => {
  let component: JournalPreviewDialogComponent;
  let fixture: ComponentFixture<JournalPreviewDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ JournalPreviewDialogComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(JournalPreviewDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
