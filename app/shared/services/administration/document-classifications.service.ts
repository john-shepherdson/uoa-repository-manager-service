import { environment } from 'src/environments/environment';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { DocumentClassification } from '../../models/document-classification.interface';
import { GenericRestService } from '../generic-rest.service';

@Injectable({
  providedIn: 'root'
})
export class DocumentClassificationsService extends GenericRestService<DocumentClassification> {

  constructor(private http: HttpClient) {
    super(`${environment.baseApiUrl}${environment.apiUrl.configurationWs}/documents-classifications`, http); // TODO: Change this when GenericRestService<> changes.
  }
}
