import { UtilsService } from './../../../../../shared/utils/utils.service';
import { InvoiceProcessesService } from './../../../../../shared/services/invoice-processes.service';
import {Component, OnInit} from '@angular/core';
import {DynamicDialogConfig, DynamicDialogRef} from 'primeng/dynamicdialog';
import { ReceivedFiles } from 'src/app/shared/models/receivedFiles.interface';

@Component({
  selector: 'app-file-viewer-popup',
  templateUrl: './file-viewer-popup.component.html',
  styleUrls: ['./file-viewer-popup.component.scss']
})
export class FileViewerPopupComponent implements OnInit {

  document: ReceivedFiles;
  url : string;
  viewer: any;

  constructor(public ref: DynamicDialogRef,
              public config: DynamicDialogConfig,
              public invoiceProcessesService: InvoiceProcessesService,
              public utils: UtilsService
  ) {
    this.config.header = 'Preview Document';
    this.config.height = 'auto';
    this.config.width = '50vw';
  }

  ngOnInit(): void {
    console.log(this.config.data);
    this.document = this.config.data as ReceivedFiles;
    console.log(this.document);
    if (this.document?.dmsFileType) {
      this.viewer = 'google';
      this.url = this.document.rtaFolderPath + this.document.dmsFileName;
      // this.url = 'http://www.africau.edu/images/default/sample.pdf';
    }
  }

  downloadFile(): void {
    this.invoiceProcessesService.downloadFile(this.document.id).subscribe((base64) => {
      const blob = this.utils.base64ToFile(base64, this.document.dmsFileType);
      const url = window.URL.createObjectURL(blob);
      window.open(url);
    });
  }
}
