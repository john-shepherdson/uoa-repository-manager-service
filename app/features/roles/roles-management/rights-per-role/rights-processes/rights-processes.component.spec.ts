import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RightsProcessesComponent } from './rights-processes.component';

describe('RightsProcessesComponent', () => {
  let component: RightsProcessesComponent;
  let fixture: ComponentFixture<RightsProcessesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RightsProcessesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RightsProcessesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
