import {Component, OnInit} from '@angular/core';
import {DialogService, DynamicDialogConfig, DynamicDialogRef} from 'primeng/dynamicdialog';
import {FileViewerPopupComponent} from '../file-viewer-popup/file-viewer-popup.component';
import {InboxManagementService} from '../../../../../shared/services/inbox-management.service';
import {ReceivedFile} from '../../../../../shared/models/inbox-document.interface';
import {InboxBatch} from '../../../../../shared/models/inbox-batch.interface';
import { NotificationsHandlingService } from 'src/app/shared/services/notifications-handling/notifications-handling.service';
import { ReceivedFiles } from 'src/app/shared/models/receivedFiles.interface';

@Component({
  selector: 'app-forward-file-to-abby-for-recognition-dialog',
  templateUrl: './forward-file-to-abby-for-recognition-dialog.component.html',
  styleUrls: ['./forward-file-to-abby-for-recognition-dialog.component.scss']
})
export class ForwardFileToAbbyForRecognitionDialogComponent implements OnInit {
  documents: ReceivedFiles[] = [];
  documentBatch: InboxBatch;

  constructor(
    public ref: DynamicDialogRef
    , public config: DynamicDialogConfig
    , private dialogService: DialogService
    , private inboxService: InboxManagementService
    , private notificationService: NotificationsHandlingService) {

    this.config.header = 'Forward Documents';
  }

  ngOnInit(): void {
    this.documentBatch = this.config.data;
    this.documents = [this.documentBatch.receivedFile];
    console.log(this.documents, this.config);
  }

  showOrDownloadFile(document: any) {
    this.dialogService.open(FileViewerPopupComponent, {data: document});
  }

  onForward() {
    this.inboxService.forward(String(this.documentBatch.statusPerDocRecId)).subscribe( result => {
      this.notificationService.showOnForwardSuccess();
    });
    this.ref.close();
  }

  closeDialog() {
    this.ref.close();
  }
}
