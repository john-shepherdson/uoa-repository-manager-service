import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InvoiceProcessTableComponent } from './invoice-process-table.component';

describe('InvoiceProcessTableComponent', () => {
  let component: InvoiceProcessTableComponent;
  let fixture: ComponentFixture<InvoiceProcessTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ InvoiceProcessTableComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(InvoiceProcessTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
