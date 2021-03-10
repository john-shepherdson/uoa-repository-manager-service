import {Component, Input, OnInit} from '@angular/core';
import {AlteryxUnhandledData} from '../../../../shared/models/alteryx-unhandled-data.interface';
import {AlteryxException} from '../../../../shared/models/alteryx-exception.interface';
import {DialogService} from 'primeng/dynamicdialog';
import {ExceptionDataPreviewPopupComponent} from './exception-data-preview-popup/exception-data-preview-popup.component';
import {InvoiceProcessesService} from '../../../../shared/services/invoice-processes.service';
import { NotificationsHandlingService } from 'src/app/shared/services/notifications-handling/notifications-handling.service';

@Component({
  selector: 'app-process-exception-manipulation',
  templateUrl: './process-exception-manipulation.component.html',
  styleUrls: ['./process-exception-manipulation.component.scss']
})
export class ProcessExceptionManipulationComponent implements OnInit {
  @Input()
  receivedException: AlteryxException;

  constructor(private dialogService: DialogService, private processService: InvoiceProcessesService, 
    private notificationService: NotificationsHandlingService) {
  }

  ngOnInit(): void {
  }

  preview(exception: AlteryxException): void {
    this.dialogService.open(ExceptionDataPreviewPopupComponent, {data: exception});
    // this will be done by  pagidas
  }

  recalculation(exception: AlteryxException): void {
    this.processService.recalculateException(exception.id).subscribe( result => {
      this.notificationService.showRecalculateExceptionSuccess();
    });
  }
}
