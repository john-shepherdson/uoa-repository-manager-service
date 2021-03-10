import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProcessUnhandledDataComponent } from './process-unhandled-data.component';

describe('ProcessUnhandledDataComponent', () => {
  let component: ProcessUnhandledDataComponent;
  let fixture: ComponentFixture<ProcessUnhandledDataComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ProcessUnhandledDataComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProcessUnhandledDataComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
