import {Component, OnInit} from '@angular/core';
import {DialogService, DynamicDialogConfig, DynamicDialogRef} from 'primeng/dynamicdialog';
import {FileDownloadSearchComponent} from '../../file-download-search/file-download-search.component';
import {InvoiceDownloadSchedulerService} from '../../../../../shared/services/invoice-download-scheduler.service';
import { NotificationsHandlingService } from 'src/app/shared/services/notifications-handling/notifications-handling.service';

@Component({
  selector: 'app-file-download-scheduler-configurations-dialog',
  templateUrl: './file-download-scheduler-configurations-dialog.component.html',
  styleUrls: ['./file-download-scheduler-configurations-dialog.component.scss']

})
export class FileDownloadSchedulerConfigurationsDialogComponent implements OnInit {
  //TODO when this window first open it doesn't show the correct value in the dropdown selected after the first time everything is fine
  frequency: string;
  frequencies: string[] = [];

  constructor(public ref: DynamicDialogRef, public config: DynamicDialogConfig, private dialogService: DialogService
    , private downloadService: InvoiceDownloadSchedulerService, private notificationService: NotificationsHandlingService) {
    this.config.header = 'Configuration';
    // TODO this must be fixed
    //this.config.width = '23%';
    //this.config.contentStyle = {'text-align': 'center', height: '100%'};
  }

  ngOnInit(): void {
    this.downloadService.getTimeIntervals().subscribe(x => {
      console.log(x);
      this.frequencies = x;
      this.frequencies = this.frequencies.map(item => item = `Every ${item} min`);
      this.frequency = this.config?.data?.frequency;
      //this.config.height = `${this.frequencies.length * 5 + 5}%`;
    });
  }

  onSave(): void {
    this.downloadService.updateTimeIntervals(this.frequency).subscribe(x => {
      this.notificationService.showUpdateTimeIntervalsSuccess();
      this.ref.close(this.frequency);
    });
  }

  closeDialog(): void {
    this.ref.close();
  }
}
