import {Component, OnInit} from '@angular/core';
import {DocumentClassification} from '../../../../../shared/models/document-classification.interface';
import {DocumentSubclassification} from '../../../../../shared/models/document-subclassification.interface';
import {DialogService, DynamicDialogConfig, DynamicDialogRef} from 'primeng/dynamicdialog';
import {FileViewerPopupComponent} from '../file-viewer-popup/file-viewer-popup.component';
import {InboxManagementService} from '../../../../../shared/services/inbox-management.service';
import {DocumentClassificationService} from '../../../../../shared/services/document-classification.service';
import {DocumentSubclassificationService} from '../../../../../shared/services/document-subclassification.service';
import {InboxBatch} from '../../../../../shared/models/inbox-batch.interface';
import {ReceivedFile} from '../../../../../shared/models/inbox-document.interface';
import { NotificationsHandlingService } from 'src/app/shared/services/notifications-handling/notifications-handling.service';
import { ReceivedFiles } from 'src/app/shared/models/receivedFiles.interface';

@Component({
  selector: 'app-edit-file-class-and-qeue-to-abby-for-recognition-dialog',
  templateUrl: './edit-file-class-and-qeue-to-abby-for-recognition-dialog.component.html',
  styleUrls: ['./edit-file-class-and-qeue-to-abby-for-recognition-dialog.component.scss']
})
export class EditFileClassAndQeueToAbbyForRecognitionDialogComponent implements OnInit {

  selectedClassification = null;
  selectedSubClassification = null;
  documents: ReceivedFiles[];
  subclassificationOptionsDepSelection: DocumentSubclassification[] = [];

  // TODO: Uncomment below when we have services
  classificationOptions: DocumentClassification[] = [];

  // TODO: Uncomment below when we have services
  subclassificationOptions: DocumentSubclassification[] = [];

  // TODO: Comment below when we have services
  private documentBatch: InboxBatch;

  constructor(public ref: DynamicDialogRef
    , public config: DynamicDialogConfig
    , private dialogService: DialogService
    , private inboxService: InboxManagementService
    , private documentClassificationsService: DocumentClassificationService
    , private documentSubclassificationService: DocumentSubclassificationService
    , private notificationService: NotificationsHandlingService) {

    this.config.width = '80vw';
    this.config.height = '60vh';
    this.config.header = this.config.data.title;
  }

  ngOnInit(): void {

    // TODO: call service to get classifications. when it is ready
    // TODO: call service to get subclassifications. when it is ready
    console.log('hey', this.config.data);
    // this.selectedClassification = this.classificationOptions[0].classificationName;
    this.documentBatch = this.config.data.document;
    this.documents = [this.documentBatch.receivedFile];
    this.documentClassificationsService.getAll().subscribe(classes => {

      this.classificationOptions = classes;
      this.documentSubclassificationService.getAll().subscribe(subclasses => {
        this.subclassificationOptions = subclasses;
        this.toBeNamed();
      });

    });

  }

  toBeNamed(): void {
    console.log(this.subclassificationOptions);
    this.subclassificationOptionsDepSelection = this.subclassificationOptions.filter((item) => {
      console.log(item);
      return item.documentClassification.classificationName === this.selectedClassification;
    });
  }

  showOrDownloadFile(document: any): void {
    this.dialogService.open(FileViewerPopupComponent, {data: document});
  }

  onClassificationSelect($event): void {
    this.subclassificationOptionsDepSelection = this.subclassificationOptions.filter((item) => {
      return item.documentClassification.classificationName === this.selectedClassification;
    });
  }

  onClassify(): void {
    // TODO: Update documents classification and sub-classification on click of classify

    const inboxBatch = this.documentBatch;
    (inboxBatch.receivedFile as ReceivedFile).abbyClassification  = this.selectedClassification;
    (inboxBatch.receivedFile as ReceivedFile).abbySubClassification = this.selectedSubClassification;
    this.inboxService.reclassify(inboxBatch).subscribe( result => {
      this.notificationService.showOnIgnoreFileSuccess();
    });
    this.ref.close();
  }

  closeDialog(): void {
    this.ref.close();
  }

}

