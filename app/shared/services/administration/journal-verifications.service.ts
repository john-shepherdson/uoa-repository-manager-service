import { environment } from 'src/environments/environment';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { JournalVerification } from '../../models/journal-verification.interface';

@Injectable({
  providedIn: 'root'
})
export class JournalVerificationsService {

  baseUrl: string;

  constructor(private http: HttpClient) {
    this.baseUrl = `${environment.baseApiUrl}${environment.apiUrl.verificationRulesWs}/verifications/journalVerifications`;
  }

  getJournalVerifications(): Observable<JournalVerification[]> {
    return this.http.get<JournalVerification[]>(this.baseUrl);
  }
}
