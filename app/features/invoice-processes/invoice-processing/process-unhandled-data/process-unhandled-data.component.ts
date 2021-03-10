import {Component, Input, OnInit} from '@angular/core';
import {AlteryxUnhandledData} from '../../../../shared/models/alteryx-unhandled-data.interface';
import {DialogService} from 'primeng/dynamicdialog';
import {PreviewUnhandledDataPopupComponent} from './preview-unhandled-data-popup/preview-unhandled-data-popup.component';
import {ReclassifyUnhandledDataDialogComponent} from './reclassify-unhandled-data-dialog/reclassify-unhandled-data-dialog.component';

@Component({
  selector: 'app-process-unhandled-data',
  templateUrl: './process-unhandled-data.component.html',
  styleUrls: ['./process-unhandled-data.component.scss']
})
export class ProcessUnhandledDataComponent implements OnInit {
  @Input()
  unhandledDataList: AlteryxUnhandledData[];

  constructor(private dialogService: DialogService) {
  }

  ngOnInit(): void {
  }

  preview(unhandledData: AlteryxUnhandledData) {
    this.dialogService.open(PreviewUnhandledDataPopupComponent, {data: unhandledData.record.invoiceMasterData});
  }

  reclassification(unhandledData: AlteryxUnhandledData) {
    this.dialogService.open(ReclassifyUnhandledDataDialogComponent, {data: unhandledData});

  }
}
