import { TestBed } from '@angular/core/testing';

import { JournalVerificationsService } from './journal-verifications.service';

describe('JournalVerificationsService', () => {
  let service: JournalVerificationsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(JournalVerificationsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
