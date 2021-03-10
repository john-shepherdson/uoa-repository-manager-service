import { TestBed } from '@angular/core/testing';

import { CapturingVerificationsService } from './capturing-verifications.service';

describe('CapturingVerificationsService', () => {
  let service: CapturingVerificationsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CapturingVerificationsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
