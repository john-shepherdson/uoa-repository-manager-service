import {environment} from 'src/environments/environment';
import {Injectable} from '@angular/core';
import {GenericRestService} from './generic-rest.service';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import { ReceivedFile } from '../models/inbox-document.interface';


@Injectable({
  providedIn: 'root'
})
export class ReceivedFilesService extends GenericRestService<ReceivedFile> {

  constructor(private http: HttpClient) {
    super(`${environment.baseApiUrl}${environment.apiUrl.documentsProcessesWs}/receivedFiles`, http);
  }

  public getLatestFilesByIpowerClientId(iPowerClientCode:string): Observable<ReceivedFile[]> {
    return this.http.get<ReceivedFile[]>(this.baseUrl + '/latestFilesPerClient/'+ iPowerClientCode);
  }

}


