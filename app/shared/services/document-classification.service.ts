import { environment } from 'src/environments/environment';
import {Injectable} from '@angular/core';
import {GenericRestService} from './generic-rest.service';
import {InboxBatch} from '../models/inbox-batch.interface';
import {DocumentClassification} from '../models/document-classification.interface';
import {HttpClient} from '@angular/common/http';
import {DocumentSubclassification} from '../models/document-subclassification.interface';

@Injectable({
  providedIn: 'root'
})
export class DocumentClassificationService extends GenericRestService<DocumentClassification> {

  constructor(private http: HttpClient) {
    super(`${environment.baseApiUrl}${environment.apiUrl.configurationWs}/documents-classifications`, http);
  }


}
