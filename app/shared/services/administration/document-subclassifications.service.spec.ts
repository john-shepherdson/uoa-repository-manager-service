import { TestBed } from '@angular/core/testing';

import { DocumentSubclassificationsService } from './document-subclassifications.service';

describe('DocumentSubclassificationsService', () => {
  let service: DocumentSubclassificationsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DocumentSubclassificationsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
