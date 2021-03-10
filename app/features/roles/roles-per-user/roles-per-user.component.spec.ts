import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RolesPerUserComponent } from './roles-per-user.component';

describe('RolesPerUserComponent', () => {
  let component: RolesPerUserComponent;
  let fixture: ComponentFixture<RolesPerUserComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RolesPerUserComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RolesPerUserComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
