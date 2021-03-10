import {Component, OnInit} from '@angular/core';
import {DialogService} from 'primeng/dynamicdialog';
import {FileDownloadSchedulerConfigurationsDialogComponent} from './file-download-scheduler-configurations-dialog/file-download-scheduler-configurations-dialog.component';
import {InvoiceDownloadSchedulerService} from '../../../../shared/services/invoice-download-scheduler.service';
import { USER_RIGHTS } from 'src/app/shared/enums/USER_RIGHTS.enum';
import { environment } from 'src/environments/environment';
import { AuthService } from 'src/app/shared/services/auth.service';

@Component({
  selector: 'app-file-download-configurations',
  templateUrl: './file-download-configurations.component.html',
  styleUrls: ['./file-download-configurations.component.scss']
})
export class FileDownloadConfigurationsComponent implements OnInit {
  frequency: string = '0';

  constructor(private dialogService: DialogService, private downloadService: InvoiceDownloadSchedulerService, private authService: AuthService) {
  }

  ngOnInit(): void {
    this.downloadService.getCurrentFrequency().subscribe(x => {
      this.frequency = `Every ${x.value} min`;
    });

  }

  changeConfigurations(): void {
    this.dialogService.open(FileDownloadSchedulerConfigurationsDialogComponent,
      {data: {frequency: this.frequency}})
      .onClose.subscribe(x => {
      // if x returns that means frequency was updated normaly in the back else the window closed from cancel button
      if (x) {
        this.frequency = `Every ${x} min`;
      }
    });

  }

  canConfigureRepetitionFrequency() : boolean {
    return this.authService.userHasRightForClient(USER_RIGHTS.A01, environment.globalRightsClientID);
  }
}
