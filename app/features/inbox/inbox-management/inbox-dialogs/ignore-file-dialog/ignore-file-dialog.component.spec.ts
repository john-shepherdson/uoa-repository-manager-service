import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IgnoreFileDialogComponent } from './ignore-file-dialog.component';

describe('IgnoreFileDialogComponent', () => {
  let component: IgnoreFileDialogComponent;
  let fixture: ComponentFixture<IgnoreFileDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ IgnoreFileDialogComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(IgnoreFileDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
