import { environment } from 'src/environments/environment';
import {Injectable} from '@angular/core';
import {GenericRestService} from './generic-rest.service';
import {HttpClient, HttpResponse} from '@angular/common/http';
import {InboxBatch} from '../models/inbox-batch.interface';

@Injectable({
  providedIn: 'root'
})
export class InboxManagementService extends GenericRestService<InboxBatch> {

  constructor(private http: HttpClient) {
    super(`${environment.baseApiUrl}${environment.apiUrl.documentsProcessesWs}/status`, http);
  }

  downloadFile(url: string): any {
    return this.http.get(url, {responseType: 'blob'});
  }


  ignoreFile(id: string): any {
    return this.http.post(`${this.baseUrl}/ignore/${id}`, '');
  }

  forward(id: string): any {
    return this.http.post(`${this.baseUrl}/forward/${id}`, '');
  }

  reclassify(doc: InboxBatch): any {
    return this.http.put(`${this.baseUrl}/reclassify`, doc);
  }

}
