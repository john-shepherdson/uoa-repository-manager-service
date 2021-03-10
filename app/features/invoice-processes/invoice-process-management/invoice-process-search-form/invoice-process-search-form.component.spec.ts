import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InvoiceProcessSearchFormComponent } from './invoice-process-search-form.component';

describe('InvoiceProcessSearchFormComponent', () => {
  let component: InvoiceProcessSearchFormComponent;
  let fixture: ComponentFixture<InvoiceProcessSearchFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ InvoiceProcessSearchFormComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(InvoiceProcessSearchFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
