import {Component, OnInit} from '@angular/core';
import {DialogService, DynamicDialogConfig, DynamicDialogRef} from 'primeng/dynamicdialog';
import {FileViewerPopupComponent} from '../file-viewer-popup/file-viewer-popup.component';
import {InboxManagementService} from '../../../../../shared/services/inbox-management.service';
import {InboxBatch} from '../../../../../shared/models/inbox-batch.interface';
import { NotificationsHandlingService } from 'src/app/shared/services/notifications-handling/notifications-handling.service';
import { ReceivedFiles } from 'src/app/shared/models/receivedFiles.interface';

@Component({
  selector: 'app-ignore-file-dialog',
  templateUrl: './ignore-file-dialog.component.html',
  styleUrls: ['./ignore-file-dialog.component.scss']
})
export class IgnoreFileDialogComponent implements OnInit {
  documents: ReceivedFiles[] = [];
  private documentBatch: InboxBatch;

  constructor(public ref: DynamicDialogRef,
              public config: DynamicDialogConfig,
              private dialogService: DialogService,
              private inboxService: InboxManagementService,
              private notificationService: NotificationsHandlingService) {
    //TODO: find how to change the header from the HTML
    this.config.header = 'Ignore Document';

  }

  ngOnInit(): void {
    this.documentBatch = this.config.data;
    this.documents = [this.documentBatch.receivedFile];
    console.log(this.documents);
  }

  showOrDownloadFile(document: any): void {
    this.dialogService.open(FileViewerPopupComponent, {data: document});
  }

  closeDialog(): void {
    this.ref.close();
  }

  onIgnoreFile(): void {
    this.inboxService.ignoreFile(String(this.documentBatch.statusPerDocRecId)).subscribe( result => {
      this.notificationService.showOnIgnoreFileSuccess();
    });
    this.ref.close();
  }
}
