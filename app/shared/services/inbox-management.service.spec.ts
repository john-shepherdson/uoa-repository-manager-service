import { TestBed } from '@angular/core/testing';

import { InboxManagementService } from './inbox-management.service';

describe('InboxManagementService', () => {
  let service: InboxManagementService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(InboxManagementService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
