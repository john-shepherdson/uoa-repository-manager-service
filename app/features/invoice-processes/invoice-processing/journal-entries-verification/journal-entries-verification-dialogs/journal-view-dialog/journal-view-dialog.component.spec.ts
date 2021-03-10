import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JournalViewDialogComponent } from './journal-view-dialog.component';

describe('JournalViewDialogComponent', () => {
  let component: JournalViewDialogComponent;
  let fixture: ComponentFixture<JournalViewDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ JournalViewDialogComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(JournalViewDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
