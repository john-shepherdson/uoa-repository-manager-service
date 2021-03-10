import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RightsPerRoleComponent } from './rights-per-role.component';

describe('RightsPerRoleComponent', () => {
  let component: RightsPerRoleComponent;
  let fixture: ComponentFixture<RightsPerRoleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RightsPerRoleComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RightsPerRoleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
