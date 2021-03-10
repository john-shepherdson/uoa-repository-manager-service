import { environment } from 'src/environments/environment';
import { CapturingVerification } from './../../models/capturing-verification.interface';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CapturingVerificationsService {

  baseUrl: string;

  constructor(private http: HttpClient) {
    this.baseUrl = `${environment.baseApiUrl}${environment.apiUrl.verificationRulesWs}/verifications/capturingVerifications`;
  }

  getCapturingVerifications(): Observable<CapturingVerification[]> {
    return this.http.get<CapturingVerification[]>(this.baseUrl);
  }
}
