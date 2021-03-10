import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InboxSearchFormComponent } from './inbox-search-form.component';

describe('InboxSearchFormComponent', () => {
  let component: InboxSearchFormComponent;
  let fixture: ComponentFixture<InboxSearchFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ InboxSearchFormComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(InboxSearchFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
