import { TestBed } from '@angular/core/testing';

import { IpowerClientsService } from './ipower-clients.service';

describe('IpowerClientsService', () => {
  let service: IpowerClientsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(IpowerClientsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
