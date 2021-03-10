import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FileViewerPopupComponent } from './file-viewer-popup.component';

describe('FileViewerPopupComponent', () => {
  let component: FileViewerPopupComponent;
  let fixture: ComponentFixture<FileViewerPopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FileViewerPopupComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FileViewerPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
