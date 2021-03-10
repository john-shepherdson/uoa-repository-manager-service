import {Component, OnInit, ViewChild} from '@angular/core';
import {DialogService, DynamicDialogConfig, DynamicDialogRef} from 'primeng/dynamicdialog';
import {InboxDocumentsTableComponent} from '../../../../inbox/inbox-management/inbox-documents-table/inbox-documents-table.component';
import {FileViewerPopupComponent} from '../../../../inbox/inbox-management/inbox-dialogs/file-viewer-popup/file-viewer-popup.component';
import { ReceivedFile } from 'src/app/shared/models/inbox-document.interface';
import { DownloadProcessTemp } from 'src/app/shared/models/download-process-temp.interafce';
import { ReceivedFilesService } from 'src/app/shared/services/received-files.service';

@Component({
  selector: 'app-file-table-dialog',
  templateUrl: './file-table-dialog.component.html',
  styleUrls: ['./file-table-dialog.component.scss']
})
export class FileTableDialogComponent implements OnInit {
  downloadProcessTemp: DownloadProcessTemp;
  receivedFiles: ReceivedFile[];

  constructor(public ref: DynamicDialogRef, public config: DynamicDialogConfig, private dialogService: DialogService, private receivedFilesService: ReceivedFilesService) {
    this.config.header = 'Forward Documents';
  }

  // @ViewChild(InboxDocumentsTableComponent, {static: true})
  // inboxDocumentsTable: InboxDocumentsTableComponent;

  ngOnInit(): void {
    this.downloadProcessTemp = this.config.data[0]
    console.log(this.downloadProcessTemp);

    this.receivedFilesService.getLatestFilesByIpowerClientId(this.downloadProcessTemp.iPowerClientCode).subscribe(result => {
      console.log(result);
      this.receivedFiles = result;
      console.log(this.receivedFiles);
      this.receivedFiles.map(item=> item.iPowerClientName = this.downloadProcessTemp.iPowerClientName);
    },
      error => {
        console.log('error');
      });
    console.log( this.config);
    console.log(this.downloadProcessTemp);

    // this.inboxDocumentsTable.documents = this.documents;
  }

  showOrDownloadFile(downloadProcessTemp: any): void {

    this.dialogService.open(FileViewerPopupComponent, {data: downloadProcessTemp});
  }

}
