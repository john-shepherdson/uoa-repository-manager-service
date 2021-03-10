import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProcessExceptionManipulationComponent } from './process-exception-manipulation.component';

describe('ProcessExceptionManipulationComponent', () => {
  let component: ProcessExceptionManipulationComponent;
  let fixture: ComponentFixture<ProcessExceptionManipulationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ProcessExceptionManipulationComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProcessExceptionManipulationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
