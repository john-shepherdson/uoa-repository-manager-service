import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DataCapturingAndVerificationComponent } from './data-capturing-and-verification.component';

describe('DataCapturingAndVerificationComponent', () => {
  let component: DataCapturingAndVerificationComponent;
  let fixture: ComponentFixture<DataCapturingAndVerificationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DataCapturingAndVerificationComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DataCapturingAndVerificationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
