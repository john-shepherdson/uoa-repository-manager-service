import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FileDownloadConfigurationsComponent } from './file-download-configurations.component';

describe('FileDownloadConfigurationsComponent', () => {
  let component: FileDownloadConfigurationsComponent;
  let fixture: ComponentFixture<FileDownloadConfigurationsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FileDownloadConfigurationsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FileDownloadConfigurationsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
