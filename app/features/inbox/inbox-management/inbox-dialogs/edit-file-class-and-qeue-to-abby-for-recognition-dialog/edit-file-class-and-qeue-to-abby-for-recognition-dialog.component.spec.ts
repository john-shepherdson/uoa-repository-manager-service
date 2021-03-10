import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditFileClassAndQeueToAbbyForRecognitionDialogComponent } from './edit-file-class-and-qeue-to-abby-for-recognition-dialog.component';

describe('EditFileClassAndQeueToAbbyForRecognitionDialogComponent', () => {
  let component: EditFileClassAndQeueToAbbyForRecognitionDialogComponent;
  let fixture: ComponentFixture<EditFileClassAndQeueToAbbyForRecognitionDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EditFileClassAndQeueToAbbyForRecognitionDialogComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EditFileClassAndQeueToAbbyForRecognitionDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
