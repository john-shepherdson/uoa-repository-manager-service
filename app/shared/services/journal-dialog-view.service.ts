import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {Observable} from "rxjs";
import {environment} from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class JournalDialogViewService {

  constructor(private http: HttpClient) {
  }

  getIframe(journalEntryId: string): Observable<string> {
    return this.http.get<string>(
      `${environment.baseApiUrl}${environment.apiUrl.documentsProcessesWs}/journalEntries/view/` + journalEntryId.toString());
  }
}
