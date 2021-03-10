import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {environment} from '../../../environments/environment';
import {Observable} from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class JournalDialogEditService {

  constructor(private http: HttpClient) {
  }

  getIframe(journalEntryId: string): Observable<string> {
    return this.http.get<string>(
      `${environment.baseApiUrl}${environment.apiUrl.documentsProcessesWs}/journalEntries/edit/` + journalEntryId.toString());
  }


}
