import { TestBed } from '@angular/core/testing';

import { DocumentClassificationsService } from './document-classifications.service';

describe('DocumentClassificationsService', () => {
  let service: DocumentClassificationsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DocumentClassificationsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
