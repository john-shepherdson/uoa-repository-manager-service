import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FileDownloadExecutionInfoComponent } from './file-download-execution-info.component';

describe('FileDownloadExecutionInfoComponent', () => {
  let component: FileDownloadExecutionInfoComponent;
  let fixture: ComponentFixture<FileDownloadExecutionInfoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FileDownloadExecutionInfoComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FileDownloadExecutionInfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
