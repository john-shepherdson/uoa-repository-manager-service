import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConfiguratorFormComponent } from './configurator-form.component';

describe('ConfiguratorFormComponent', () => {
  let component: ConfiguratorFormComponent;
  let fixture: ComponentFixture<ConfiguratorFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ConfiguratorFormComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ConfiguratorFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
