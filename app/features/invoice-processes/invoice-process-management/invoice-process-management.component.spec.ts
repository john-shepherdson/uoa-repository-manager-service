import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InvoiceProcessManagementComponent } from './invoice-process-management.component';

describe('InvoiceProcessManagementComponent', () => {
  let component: InvoiceProcessManagementComponent;
  let fixture: ComponentFixture<InvoiceProcessManagementComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ InvoiceProcessManagementComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(InvoiceProcessManagementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
