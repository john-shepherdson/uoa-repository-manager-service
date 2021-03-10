import { environment } from 'src/environments/environment';
import {Injectable} from '@angular/core';
import {GenericRestService} from './generic-rest.service';
import {DocumentSubclassification} from '../models/document-subclassification.interface';
import {HttpClient} from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class DocumentSubclassificationService extends GenericRestService<DocumentSubclassification> {

  constructor(private http: HttpClient) {
    super( `${environment.baseApiUrl}${environment.apiUrl.configurationWs}/documents-subclassifications`, http);
  }

}
