import { StatusPerDocument } from './../../../../shared/models/status-per-document.interface';
import { Component, OnInit } from '@angular/core';
import { LazyLoadEvent } from 'primeng/api';
import { ReceivedFile } from '../../../../shared/models/inbox-document.interface';
import { FILE_TYPE } from '../../../../shared/enums/FILE_TYPE.enum';
import { DialogService } from 'primeng/dynamicdialog';
import { IgnoreFileDialogComponent } from '../inbox-dialogs/ignore-file-dialog/ignore-file-dialog.component';
import { InboxManagementService } from '../../../../shared/services/inbox-management.service';
import { InboxSearchCriteriaInterface } from '../../../../shared/models/inbox-search-criteria.interface';
import { EditFileClassAndQeueToAbbyForRecognitionDialogComponent } from '../inbox-dialogs/edit-file-class-and-qeue-to-abby-for-recognition-dialog/edit-file-class-and-qeue-to-abby-for-recognition-dialog.component';
import { ForwardFileToAbbyForRecognitionDialogComponent } from '../inbox-dialogs/forward-file-to-abby-for-recognition-dialog/forward-file-to-abby-for-recognition-dialog.component';
import { CLASSIFICATION_STATUS } from '../../../../shared/enums/CLASSIFICATION_STATUS.enum';
import { FileViewerPopupComponent } from '../inbox-dialogs/file-viewer-popup/file-viewer-popup.component';
import { InboxBatch } from '../../../../shared/models/inbox-batch.interface';
import { Page } from '../../../../shared/models/paging/page.interface';
import { ReceivedFiles } from 'src/app/shared/models/receivedFiles.interface';
import { AuthService } from 'src/app/shared/services/auth.service';
import { USER_RIGHTS } from 'src/app/shared/enums/USER_RIGHTS.enum';


@Component({
  selector: 'app-inbox-documents-table',
  templateUrl: './inbox-documents-table.component.html',
  styleUrls: ['./inbox-documents-table.component.scss']
})
export class InboxDocumentsTableComponent implements OnInit {

  // tslint:disable-next-line:variable-name
  loading = true;
  documents: ReceivedFiles[];
  documentsBatch: InboxBatch[];
  totalRecords: any;

  // tslint:disable-next-line:variable-name
  private _documentRequest: InboxSearchCriteriaInterface; // DocumentsRequest;

  constructor(public dialogService: DialogService, private inboxManagementService: InboxManagementService, public auth: AuthService) {
  }


  get documentRequest(): InboxSearchCriteriaInterface {

    return this._documentRequest;
  }

  set documentRequest(value) {
    console.log(value);
    this._documentRequest = value;
    this.loadDocuments(null);
  }


  ngOnInit(): void {

    // this.loading = false;
  }

  changeIcon(document:any): string{
    if(document?.ignored){
      return 'pi pi-eye-slash';
    }else{
      return 'pi pi-eye';
    }
  }

  loadDocuments(event: LazyLoadEvent): void {
    this.loading = true;
    this.documentRequest.receivedFrom = new Date(Date.UTC(this.documentRequest.receivedFrom?.getFullYear(), this.documentRequest.receivedFrom?.getMonth(), this.documentRequest.receivedFrom?.getDate()));
    this.documentRequest.receivedTo = new Date(Date.UTC(this.documentRequest.receivedTo?.getFullYear(), this.documentRequest.receivedTo?.getMonth(), this.documentRequest.receivedTo?.getDate() + 1));
    this.documentRequest.receivedTo?.setMilliseconds(this.documentRequest.receivedTo?.getMilliseconds() - 1);
    if (event) {
      this.inboxManagementService.searchByCriteriaPaged(
        event.first / event.rows,
        event.rows, this.documentRequest,
        'inboxForm')
        .subscribe(x => {
          this.dataManagement(x as any);
        });
    } else {
      this.inboxManagementService.searchByCriteriaPaged(
        0,
        5,
        this.documentRequest,
        'inboxForm')
        .subscribe(x => {
          this.dataManagement(x as any);
        });
    }
  }


  ignoreDialog(document: any): void {
    console.log(document);
    const dynamicDialogRef = this.dialogService.open(IgnoreFileDialogComponent, { data: document });
    dynamicDialogRef.onClose.subscribe(() => {
      this.loadDocuments(null);
    });
  }

  canPreviewByUA(): boolean {
    return this.auth.userRights.find(rdc => USER_RIGHTS.C02.isGrantedToUser(rdc.rights)) != null;
  }

  showOrDownloadFile(document: any): void {

    this.dialogService.open(FileViewerPopupComponent, { data: document });
  }

  forwardDialog(document: any): void {
    console.log(document);
    this.dialogService.open(ForwardFileToAbbyForRecognitionDialogComponent, { data: document });
  }

  editClassDialog(document: any, dialogTitle: string): void {
    console.log(document);
    this.dialogService.open(EditFileClassAndQeueToAbbyForRecognitionDialogComponent, { data: { document, title: dialogTitle } });
  }

  private dataManagement(x: Page<InboxBatch>): void {
    this.documentsBatch = x.data;
    this.documents = x?.data?.map(documents => {
      return documents?.receivedFile;
    });
    this.loading = false;
  }
}
