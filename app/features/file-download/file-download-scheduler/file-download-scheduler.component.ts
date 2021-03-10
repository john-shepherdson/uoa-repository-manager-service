import {Component, OnInit, ViewChild} from '@angular/core';
import {FileDownloadSearchComponent} from './file-download-search/file-download-search.component';
import {FileDownloadRealTimeMonitorComponent} from './file-download-real-time-monitor/file-download-real-time-monitor.component';
import { RealTimeExecution } from 'src/app/shared/models/real-time-execution.interface';
import { AuthService } from 'src/app/shared/services/auth.service';
import { environment } from 'src/environments/environment';
import { USER_RIGHTS } from 'src/app/shared/enums/USER_RIGHTS.enum';

@Component({
  selector: 'app-file-download-scheduler',
  templateUrl: './file-download-scheduler.component.html',
  styleUrls: ['./file-download-scheduler.component.scss']
})
export class FileDownloadSchedulerComponent implements OnInit {
  get fileDownloadMonitoringTable(): FileDownloadRealTimeMonitorComponent {
    return this._fileDownloadMonitoringTable;
  }

  @ViewChild(FileDownloadRealTimeMonitorComponent, {static: false})
  set fileDownloadMonitoringTable(value: FileDownloadRealTimeMonitorComponent) {
    if (value) {
      this._fileDownloadMonitoringTable = value;
      this._fileDownloadMonitoringTable.searchByCriteria(
        this.fileDownloadSearch.searchFilter.value);
    }
  }

  searchFilter: any;
  executionInfo: RealTimeExecution;

  @ViewChild(FileDownloadSearchComponent, {static: true})
  fileDownloadSearch: FileDownloadSearchComponent;

  private _fileDownloadMonitoringTable: FileDownloadRealTimeMonitorComponent;

  constructor(private authService: AuthService) {
  }

  ngOnInit(): void {
  }

  searchByCriteria(): void {
    this.searchFilter = this.fileDownloadSearch.searchFilter.value;
    if (this.fileDownloadMonitoringTable) {
      this._fileDownloadMonitoringTable.searchByCriteria(
        this.fileDownloadSearch.searchFilter.value);
    }
  }

  clear() {
    this.fileDownloadSearch.resetForm();
  }

  public passData(executionInfo: RealTimeExecution): void {
    console.log(executionInfo);
    this.executionInfo = executionInfo;
  }

  canPreviewAll() : boolean {
    return this.authService.userHasRightForClient(USER_RIGHTS.A02, environment.globalRightsClientID);
  }

  canPreviewByUA() : boolean {
    return this.authService.userRights.find(rdc => USER_RIGHTS.A03.isGrantedToUser(rdc.rights)) != null;
  }
}
