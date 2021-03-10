import { TestBed, inject } from '@angular/core/testing';

import { SearchListStateService } from './search-list-state.service';

describe('SearchListStateService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [SearchListStateService]
    });
  });

  it('should be created', inject([SearchListStateService], (service: SearchListStateService) => {
    expect(service).toBeTruthy();
  }));
});
