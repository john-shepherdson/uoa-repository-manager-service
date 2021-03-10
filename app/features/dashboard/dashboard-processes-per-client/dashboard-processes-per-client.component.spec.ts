import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashboardProcessesPerClientComponent } from './dashboard-Processes-per-client.component';

describe('DashboardProcessesPerClientComponent', () => {
  let component: DashboardProcessesPerClientComponent;
  let fixture: ComponentFixture<DashboardProcessesPerClientComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DashboardProcessesPerClientComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DashboardProcessesPerClientComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
