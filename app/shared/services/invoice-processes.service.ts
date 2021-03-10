import { environment } from 'src/environments/environment';
import { Injectable } from '@angular/core';
import { GenericRestService } from './generic-rest.service';
import { LookupData } from '../models/lookup-data.interface';
import { HttpClient } from '@angular/common/http';
import { Observable, of, } from 'rxjs';
import { FullInvoiceProcess } from '../models/full-invoice-process.interface';
import { InvoiceProcess } from '../models/invoice-process.interface';
import { AlteryxUnhandledData } from '../models/alteryx-unhandled-data.interface';
import { InvoiceMasterData } from '../models/invoice-master-data.interface';
import { SentStringInterface } from '../models/sentString.interface';
import {JournalEntry} from "../models/journal-entry.interface";
import {AlteryxException} from "../models/alteryx-exception.interface";
import {ProcessFailedRecord} from "../models/process-failed-record.interface";
import {ProcessHistory} from "../models/process-history.interface";

@Injectable({
  providedIn: 'root'
})
export class InvoiceProcessesService extends GenericRestService<InvoiceProcess> {

  constructor(private http: HttpClient) {
    super(`${environment.baseApiUrl}${environment.apiUrl.documentsProcessesWs}/processes`, http);
  }

  getAllStatuses(): Observable<LookupData> {
    return this.http.get<LookupData>(this.baseUrl + '/process-status/all');
  }

  getAllFileTypes(): Observable<string[]> {
    return of(['XL', 'PDF', 'DOCX']);
  }

  getFullInvoiceProcessById(invoiceProcessId: number): Observable<FullInvoiceProcess> {
    return this.http.get<FullInvoiceProcess>(this.baseUrl + '/full/' + invoiceProcessId.toString());
  }

  getIframe(invoiceProcessId: string): Observable<string> {
    return this.http.get<string>(
      `${environment.baseApiUrl}${environment.apiUrl.documentsProcessesWs}/abbyy` + '/verify/' + invoiceProcessId.toString());
  }

  getAssignToUsersDistinct(username: string): Observable<string[]> {
    return this.http.get<string[]>(
      `${environment.baseApiUrl}${environment.apiUrl.documentsProcessesWs}/processes/search-username/` + username.toString());
  }

  reclassifyRecords(id: string, selectedClassification: any, selectedSubClassification: any): Observable<InvoiceMasterData> {
    return this.http.post<any>(
      `${environment.baseApiUrl}${environment.apiUrl.documentsProcessesWs}` +
      '/alteryx/reclassify/' + id, '', {
      params: {
        docClassificationId: selectedClassification,
        docSubClassificationId: selectedSubClassification
      }
    });
  }

  recalculateException(id: number): Observable<any> {
    return this.http.post<any>(
      `${environment.baseApiUrl}${environment.apiUrl.documentsProcessesWs}` +
      '/alteryx/recalculate-exception/' + id, ''
    );
  }

  updateVerificationCompletedForProcess(id: number): Observable<any> {
    return this.http.get(
      `${environment.baseApiUrl}${environment.apiUrl.documentsProcessesWs}` +
      '/abbyy/verification-completed/' + id
    );
  }

  downloadFile(id: number): Observable<string> {
    return this.http.get(
      `${environment.baseApiUrl}${environment.apiUrl.documentsProcessesWs}` +
      '/processes/download-file/' + id, { responseType: 'text' }
    );
  }

  assignProcess(id: number, name: string): any {
    return this.http.put(
      `${environment.baseApiUrl}${environment.apiUrl.documentsProcessesWs}` +
      '/processes/assign-process?processId=' + id + '&username=' + name, '', {responseType: 'text'}
    );
  }

  unassignProcess(id: number): any {
    return this.http.put(
      `${environment.baseApiUrl}${environment.apiUrl.documentsProcessesWs}` +
      '/processes/assign-process?processId=' + id, '', {responseType: 'text'}
    );
  }

  refreshJournalEntries(processId: number): Observable<JournalEntry[]> {
    return this.http.get<JournalEntry[]>(
      `${environment.baseApiUrl}${environment.apiUrl.documentsProcessesWs}` +
      '/processes/refresh-journal/' + processId
    );
  }

  refreshAlteryxExceptions(processId: number): Observable<AlteryxException[]> {
    return this.http.get<AlteryxException[]>(
      `${environment.baseApiUrl}${environment.apiUrl.documentsProcessesWs}` +
      '/processes/refresh-alteryx-exceptions/' + processId
    );
  }

  refreshAlteryxUnhandled(processId: number): Observable<AlteryxUnhandledData[]> {
    return this.http.get<AlteryxUnhandledData[]>(
      `${environment.baseApiUrl}${environment.apiUrl.documentsProcessesWs}` +
      '/processes/refresh-alteryx-unhandled/' + processId
    );
  }

  sendProcessToAlteryxRecalculation(id: number): any {
    return this.http.put(
      `${environment.baseApiUrl}${environment.apiUrl.documentsProcessesWs}` +
      '/processes/send-to-alteryx-recalculation/' + id , '', {responseType: 'text'}
    );
  }

  sendProcessToAbbyyVerification(id: number): any {
    return this.http.put(
      `${environment.baseApiUrl}${environment.apiUrl.documentsProcessesWs}` +
      '/processes/send-to-abbyy-verification/' + id , '' , {responseType: 'text'}
    );
  }

  setProcessCanceled(id: number): any {
    return this.http.put(
      `${environment.baseApiUrl}${environment.apiUrl.documentsProcessesWs}` +
      '/processes/set-canceled/' + id , '' , {responseType: 'text'}
    );
  }

  setProcessCompleted(id: number): any {
    return this.http.put(
      `${environment.baseApiUrl}${environment.apiUrl.documentsProcessesWs}` +
      '/processes/set-completed/' + id , '' , {responseType: 'text'}
    );
  }

  getProcessHistory(processId: number): Observable<ProcessHistory[]> {
    return this.http.get<ProcessHistory[]>(
      `${environment.baseApiUrl}${environment.apiUrl.documentsProcessesWs}` +
      '/processes/process-history/' + processId
    );
  }
}
