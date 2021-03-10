import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FileDownloadSchedulerConfigurationsDialogComponent } from './file-download-scheduler-configurations-dialog.component';

describe('FileDownloadSchedulerConfigurationsDialogComponent', () => {
  let component: FileDownloadSchedulerConfigurationsDialogComponent;
  let fixture: ComponentFixture<FileDownloadSchedulerConfigurationsDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FileDownloadSchedulerConfigurationsDialogComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FileDownloadSchedulerConfigurationsDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
