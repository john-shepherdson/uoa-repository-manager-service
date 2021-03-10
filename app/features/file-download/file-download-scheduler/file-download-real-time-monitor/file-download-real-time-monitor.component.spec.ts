import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FileDownloadRealTimeMonitorComponent } from './file-download-real-time-monitor.component';

describe('FileDownloadRealTimeMonitorComponent', () => {
  let component: FileDownloadRealTimeMonitorComponent;
  let fixture: ComponentFixture<FileDownloadRealTimeMonitorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FileDownloadRealTimeMonitorComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FileDownloadRealTimeMonitorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
