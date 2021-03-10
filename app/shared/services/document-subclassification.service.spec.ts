import { TestBed } from '@angular/core/testing';

import { DocumentSubclassificationService } from './document-subclassification.service';

describe('DocumentSubclassificationService', () => {
  let service: DocumentSubclassificationService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DocumentSubclassificationService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
