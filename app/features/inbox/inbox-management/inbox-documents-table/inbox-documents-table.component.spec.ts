import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InboxDocumentsTableComponent } from './inbox-documents-table.component';

describe('InboxDocumentsTableComponent', () => {
  let component: InboxDocumentsTableComponent;
  let fixture: ComponentFixture<InboxDocumentsTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ InboxDocumentsTableComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(InboxDocumentsTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
