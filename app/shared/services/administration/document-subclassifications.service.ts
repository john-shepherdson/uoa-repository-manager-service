import { environment } from 'src/environments/environment';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { DocumentSubclassification } from '../../models/document-subclassification.interface';
import { GenericRestService } from '../generic-rest.service';

@Injectable({
  providedIn: 'root'
})
export class DocumentSubclassificationsService extends GenericRestService<DocumentSubclassification> {

  constructor(private http: HttpClient) {
    super(`${environment.baseApiUrl}${environment.apiUrl.configurationWs}/documents-subclassifications`, http); // TODO: Change this when GenericRestService<> changes.
  }

  public getByDocumentClassificationId(docClassificationId: number): Observable<DocumentSubclassification[]> {
    return this.http.get<DocumentSubclassification[]>(this.baseUrl + '/categories/' + docClassificationId);
  }
}
