import { TestBed } from '@angular/core/testing';

import { JournalDialogViewService } from './journal-dialog-view.service';

describe('JournalDialogViewService', () => {
  let service: JournalDialogViewService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(JournalDialogViewService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
