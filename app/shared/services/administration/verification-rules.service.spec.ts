import { TestBed } from '@angular/core/testing';

import { VerificationRulesService } from './verification-rules.service';

describe('VerificationRulesServiceService', () => {
  let service: VerificationRulesService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(VerificationRulesService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
