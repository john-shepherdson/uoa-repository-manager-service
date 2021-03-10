import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JournalEntriesVerificationComponent } from './journal-entries-verification.component';

describe('JournalEntriesVerificationComponent', () => {
  let component: JournalEntriesVerificationComponent;
  let fixture: ComponentFixture<JournalEntriesVerificationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ JournalEntriesVerificationComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(JournalEntriesVerificationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
