import {Component, Input, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import { DatePipe } from '@angular/common';
import {InvoiceDownloadSchedulerService} from '../../../../shared/services/invoice-download-scheduler.service';
import { RealTimeExecution } from 'src/app/shared/models/real-time-execution.interface';

@Component({
  selector: 'app-file-download-execution-info',
  templateUrl: './file-download-execution-info.component.html',
  styleUrls: ['./file-download-execution-info.component.scss']
})
export class FileDownloadExecutionInfoComponent implements OnInit {
  @Input() executionInfoInput: RealTimeExecution;
  frequency: string = '0';
  executionInfo: FormGroup = this.fb.group({
    startDateTime: [{value: null, disabled: true}],
    elapsedTime: [{value: null, disabled: true}],
    estimatedTime: [{value: null, disabled: true}],
    repetitionFrequency: [{value: null, disabled: true}]

  });

  results: string;
  currentProcessing: string;

  constructor(private fb: FormBuilder, private downloadService: InvoiceDownloadSchedulerService) {
  }

  ngOnInit(): void {
    // TODO bounce per 2 secs
    this.executionInfoValue();
    //console.log(this.executionInfo);
    //console.log(this.executionInfoInput);
  }

  ngOnChanges(): void {
    this.results = `${this.executionInfoInput?.receivedFiles} Files have been received until now`;
    this.currentProcessing = this.executionInfoInput?.status;
  }

  executionInfoValue(): void {
    const datepipe: DatePipe = new DatePipe('en-US');
    this.downloadService.getMetadata().subscribe(x => {
      console.log(x);
      var timeStart = new Date(x?.downloadingProcedureStart).getTime();
      if(x?.downloadingProcedureFinish){
        var diffMs = (new Date(x?.downloadingProcedureFinish).getTime() - timeStart);
      }else{
        var diffMs = (new Date().getTime() - timeStart);
      }
      var diffMins = Math.round(((diffMs % 86400000) % 3600000) / 60000); // minutes
      let formattedDate = datepipe.transform(x?.downloadingProcedureStart, 'dd/MM/yyyy HH:mm');
      let formattedTime = datepipe.transform(x?.estimatedTime, 'HH:mm');
      this.executionInfo.get('startDateTime').setValue(formattedDate);
      this.executionInfo.get('elapsedTime').setValue(diffMins + ' ' + 'min');
      this.executionInfo.get('estimatedTime').setValue(formattedTime);
    });

    this.downloadService.getCurrentFrequency().subscribe(x => {
      this.executionInfo.get('repetitionFrequency').setValue(`Every ${x.value} min`);
    });
  }
}
