import {environment} from 'src/environments/environment';
import {Injectable} from '@angular/core';
import {GenericRestService} from './generic-rest.service';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {DownloadingProcedureMetadata} from '../models/downloading-procedure-metadata.interface';
import {DownloadProcessTemp} from '../models/download-process-temp.interafce';
import {SentStringInterface} from '../models/sentString.interface';


@Injectable({
  providedIn: 'root'
})
export class InvoiceDownloadSchedulerService extends GenericRestService<DownloadProcessTemp> {

  constructor(private http: HttpClient) {
    super(`${environment.baseApiUrl}${environment.apiUrl.documentsProcessesWs}/downloading-procedure`, http);
  }

  public getAllByUserId(id:number): Observable<DownloadProcessTemp[]> {
    return this.http.get<DownloadProcessTemp[]>(this.baseUrl + '/all/' + id.toString());
  }

  public highPriority(id: string): Observable<SentStringInterface> {
    return this.http.get<SentStringInterface>(this.baseUrl + '/' + 'high-priority/' + id);
  }

  public reschedule(id: string): Observable<SentStringInterface> {
    return this.http.get<SentStringInterface>(this.baseUrl + '/' + 'reschedule/' + id);
  }

  public getAllDownloadingProcedure(): Observable<DownloadProcessTemp> {
    return this.http.get<DownloadProcessTemp>(this.baseUrl + '/all');
  }

  public getWorkspaces(): Observable<string[]> {
    return this.http.get<string[]>(this.baseUrl + '/workspace/all');
  }

  public getMetadata(): Observable<DownloadingProcedureMetadata> {
    return this.http.get<DownloadingProcedureMetadata>(this.baseUrl + '/metadata/latest');
  }

  public getStatuses(): Observable<string[]> {
    return this.http.get<string[]>(this.baseUrl + '/status/all');
  }

  public getTimeIntervals(): Observable<string[]> {
    return this.http.get<string[]>(this.baseUrl + '/time/interval/all');
  }

  public getCurrentFrequency(): Observable<SentStringInterface> {
    return this.http.get<SentStringInterface>(this.baseUrl + '/time/interval');
  }

  public updateTimeIntervals(frequency: string): Observable<string[]> {
    return this.http.put<string[]>(this.baseUrl + '/time/interval', null, {params: {frequency}});
  }
}
