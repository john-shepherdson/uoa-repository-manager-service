import {Component, Input, OnInit} from '@angular/core';
import {AlteryxUnhandledData} from "../../../../../shared/models/alteryx-unhandled-data.interface";
import {ProcessFailedRecord} from "../../../../../shared/models/process-failed-record.interface";

@Component({
  selector: 'app-missing-records',
  templateUrl: './missing-records.component.html',
  styleUrls: ['./missing-records.component.scss']
})
export class MissingRecordsComponent implements OnInit {

  @Input() failedRecordsList: ProcessFailedRecord[];

  constructor() { }

  ngOnInit(): void {
  }

}
