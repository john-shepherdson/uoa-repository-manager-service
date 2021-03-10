import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FileTableDialogComponent } from './file-table-dialog.component';

describe('FileTableDialogComponent', () => {
  let component: FileTableDialogComponent;
  let fixture: ComponentFixture<FileTableDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FileTableDialogComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FileTableDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
