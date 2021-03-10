import {Component, OnInit} from '@angular/core';
import {DynamicDialogConfig, DynamicDialogRef} from 'primeng/dynamicdialog';
import {AlteryxException} from 'src/app/shared/models/alteryx-exception.interface';
import { NotificationsHandlingService } from 'src/app/shared/services/notifications-handling/notifications-handling.service';
import {InvoiceProcessesService} from '../../../../../shared/services/invoice-processes.service';

@Component({
  selector: 'app-exception-data-preview-popup',
  templateUrl: './exception-data-preview-popup.component.html',
  styleUrls: ['./exception-data-preview-popup.component.scss']
})
export class ExceptionDataPreviewPopupComponent implements OnInit {
  receivedException: AlteryxException;

  constructor(public ref: DynamicDialogRef, public config: DynamicDialogConfig, private processService: InvoiceProcessesService, 
    private notificationService: NotificationsHandlingService
  ) {
    this.config.header = 'Previewing of Unhandled Data';
    this.config.height = 'auto';
    this.config.width = 'auto';
    this.config.closable = false;
  }

  ngOnInit(): void {
    this.config.data = Array.of(this.config.data);
    console.log(this.config.data);
  }

  recalculation() { //TODO create me when endpoint is created
    this.processService.recalculateException(this.receivedException.id).subscribe( result => {
      this.notificationService.showRecalculateExceptionSuccess();
    });
  }

}
