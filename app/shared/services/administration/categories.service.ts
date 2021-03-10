import { environment } from 'src/environments/environment';
import { Category } from './../../models/category.interface';
import { GenericRestService } from './../generic-rest.service';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CategoriesService extends GenericRestService<Category> {

  constructor(private http: HttpClient) {
    super(`${environment.baseApiUrl}${environment.apiUrl.verificationRulesWs}/categories`, http); // TODO: Change this when GenericRestService<> changes.
  }

  public autosuggestCategoryName(name: string, classificationId: number = null): Observable<Category[]> {
    return this.http.get<Category[]>(this.baseUrl + '/autocomplete/categoryByNameAndDocClassification', {
      params: {
        name: name,
        classificationId: (classificationId ? classificationId.toString() : '')
      }
    });
  }

  public autosuggestCategoryCode(code: string, classificationId: number = null): Observable<Category[]> {
    return this.http.get<Category[]>(this.baseUrl + '/autocomplete/categoryByCodeAndDocClassification', {
      params: {
        code: code,
        classificationId: (classificationId ? classificationId.toString() : '')
      }
    });
  }

  public createNewCategory(category: Category) {

    // Create the model required by the backend ('CreateCategoryRequestModel') before using the generic create method.
    let createCategoryRequestModel = {
      id: null,
      docClassificationId: category.documentClassification.classificationId,
      categoryName: category.categoryName,
      categoryCode: category.categoryCode
    }

    return super.create(createCategoryRequestModel);
  }

  public updateCategory(category: Category) {

    // Create the model required by the backend ('CreateCategoryRequestModel') before using the generic create method.
    let updateCategoryRequestModel = {
      id: category.id,
      docClassificationId: category.documentClassification.classificationId,
      categoryName: category.categoryName,
      categoryCode: category.categoryCode
    }

    return super.update(updateCategoryRequestModel);
  }
}
