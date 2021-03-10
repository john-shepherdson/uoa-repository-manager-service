import {Component, OnInit} from '@angular/core';
import {DynamicDialogConfig, DynamicDialogRef} from 'primeng/dynamicdialog';
import {FormBuilder, FormGroup} from '@angular/forms';
import {DocumentClassificationService} from '../../../../../shared/services/document-classification.service';
import {DocumentSubclassificationService} from '../../../../../shared/services/document-subclassification.service';
import {AlteryxUnhandledData} from '../../../../../shared/models/alteryx-unhandled-data.interface';
import {InvoiceProcessesService} from '../../../../../shared/services/invoice-processes.service';
import {DocumentClassification} from '../../../../../shared/models/document-classification.interface';
import {DocumentSubclassification} from '../../../../../shared/models/document-subclassification.interface';
import { NotificationsHandlingService } from 'src/app/shared/services/notifications-handling/notifications-handling.service';

@Component({
  selector: 'app-reclassify-unhandled-data-dialog',
  templateUrl: './reclassify-unhandled-data-dialog.component.html',
  styleUrls: ['./reclassify-unhandled-data-dialog.component.scss']
})
export class ReclassifyUnhandledDataDialogComponent implements OnInit {
  selectedClassification: DocumentClassification;
  classificationOptions: any;
  subclassificationOptionsDepSelection: any;
  selectedSubClassification: DocumentSubclassification;
  unhandledDataList: AlteryxUnhandledData[];
  private subclassificationOptions: any;
  private invoices: any;

  constructor(public ref: DynamicDialogRef,
              public config: DynamicDialogConfig, private fb: FormBuilder,
              private documentClassificationsService: DocumentClassificationService,
              private documentSubclassificationService: DocumentSubclassificationService,
              private unhandledDataService: InvoiceProcessesService, 
              private notificationService: NotificationsHandlingService
  ) {
    this.config.header = 'Previewing of Unhandled Data';
    this.config.height = 'auto';
    this.config.width = '50vw';
    this.config.closable = false;
  }

  ngOnInit(): void {
    this.unhandledDataList = [this.config.data];
    this.invoices = this.unhandledDataList.map(x => {
      return x.record.invoiceMasterData;
    });
    this.documentClassificationsService.getAll().subscribe(classes => {

      this.classificationOptions = classes;
      this.documentSubclassificationService.getAll().subscribe(subclasses => {
        this.subclassificationOptions = subclasses;
        this.toBeNamed();
      });

    });
  }

  onClassificationSelect($event): void {
    this.subclassificationOptionsDepSelection = this.subclassificationOptions.filter((item) => {
      return item.documentClassification.classificationName === this.selectedClassification.classificationName;
    });
  }

  onClassify(): void {
    const inboxBatch = this.unhandledDataList.pop();
    inboxBatch.record.documentClassificationId = this.selectedClassification.classificationId;
    inboxBatch.record.documentSubclassificationId = this.selectedSubClassification.subclassificationId;
    this.unhandledDataService.reclassifyRecords(inboxBatch.id,
      this.selectedClassification.classificationId,
      this.selectedSubClassification.subclassificationId).subscribe( result => {
        this.notificationService.showReclassifyRecordsSuccess();
      });
    this.ref.close();
  }

  closeDialog(): void {
    this.ref.close();
  }

  private toBeNamed(): void {
    this.subclassificationOptionsDepSelection = this.subclassificationOptions.filter((item) => {
      return item.documentClassification.classificationName === this.selectedClassification;
    });
  }
}
