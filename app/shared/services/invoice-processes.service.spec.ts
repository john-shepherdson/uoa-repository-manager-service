import { TestBed } from '@angular/core/testing';

import { InvoiceProcessesService } from './invoice-processes.service';

describe('InvoiceProcessesService', () => {
  let service: InvoiceProcessesService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(InvoiceProcessesService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
