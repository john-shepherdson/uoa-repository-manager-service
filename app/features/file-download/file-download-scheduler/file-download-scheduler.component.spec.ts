import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FileDownloadSchedulerComponent } from './file-download-scheduler.component';

describe('FileDownloadSchedulerComponent', () => {
  let component: FileDownloadSchedulerComponent;
  let fixture: ComponentFixture<FileDownloadSchedulerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FileDownloadSchedulerComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FileDownloadSchedulerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
