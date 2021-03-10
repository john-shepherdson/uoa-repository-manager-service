import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ForwardFileToAbbyForRecognitionDialogComponent } from './forward-file-to-abby-for-recognition-dialog.component';

describe('ForwardFileToAbbyForRecognitionDialogComponent', () => {
  let component: ForwardFileToAbbyForRecognitionDialogComponent;
  let fixture: ComponentFixture<ForwardFileToAbbyForRecognitionDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ForwardFileToAbbyForRecognitionDialogComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ForwardFileToAbbyForRecognitionDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
