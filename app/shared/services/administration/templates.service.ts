import { environment } from 'src/environments/environment';
import { Category } from './../../models/category.interface';
import { IPowerClient } from './../../models/ipower-client.interface';
import { Observable } from 'rxjs';
import { GenericRestService } from './../generic-rest.service';
import { Injectable } from '@angular/core';
import { Template } from '../../models/template.interface';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class TemplatesService extends GenericRestService<Template> {

  constructor(private http: HttpClient) {
    super(`${environment.baseApiUrl}${environment.apiUrl.verificationRulesWs}/templates`, http); // TODO: Change this when GenericRestService<> changes.
  }

  public createNewTemplate(template: Template): Observable<Template> {
    // Create the model required by the backend ('CreateTemplateRequestModel') before using the generic create method.
    let createCategoryRequestModel = {
      id: null,
      category: template.category,
      subCategoryCode: template.subCategoryCode,
      abbyyTemplate: template.abbyyTemplate,
      clientId: template.client.id,

      // Just to comply to the required Template interface.
      documentClassification: null,
      client: null
    }

    return super.create(createCategoryRequestModel);
  }

  public updateTemplate(template: Template): Observable<Template> {

    // Create the model required by the backend ('CreateTemplateRequestModel') before using the generic create method.
    let updateCategoryRequestModel = {
      id: template.id,
      category: template.category,
      subCategoryCode: template.subCategoryCode,
      abbyyTemplate: template.abbyyTemplate,
      clientId: template.client.id,

      // Just to comply to the required Template interface.
      documentClassification: null,
      client: null
    }

    return super.update(updateCategoryRequestModel);
  }
}
