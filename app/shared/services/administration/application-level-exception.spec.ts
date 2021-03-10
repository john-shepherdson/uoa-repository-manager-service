import { TestBed } from '@angular/core/testing';
import { ApplicationLevelExceptionService } from './application-level-exception.service';


describe('ApplicationLevelExceptionService', () => {
  let service: ApplicationLevelExceptionService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ApplicationLevelExceptionService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
