import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FileDownloadSearchComponent } from './file-download-search.component';

describe('FileDownloadSearchComponent', () => {
  let component: FileDownloadSearchComponent;
  let fixture: ComponentFixture<FileDownloadSearchComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FileDownloadSearchComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FileDownloadSearchComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
