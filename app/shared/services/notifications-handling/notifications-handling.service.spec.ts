import { TestBed } from '@angular/core/testing';

import { NotificationsHandlingService } from './notifications-handling.service';

describe('NotificationsHandlingService', () => {
  let service: NotificationsHandlingService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(NotificationsHandlingService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
