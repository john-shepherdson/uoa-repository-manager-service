import { TestBed } from '@angular/core/testing';

import { JournalDialogEditService } from './journal-dialog-edit.service';

describe('JournalDialogEditService', () => {
  let service: JournalDialogEditService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(JournalDialogEditService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
