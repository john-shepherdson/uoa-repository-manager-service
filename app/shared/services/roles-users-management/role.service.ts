import { environment } from 'src/environments/environment';
import {GenericRestService} from '../generic-rest.service';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Role } from '../../models';
import { RightsCategory } from '../../models/rights-category.interface';

@Injectable({
  providedIn: 'root'
})
export class RolesService extends GenericRestService<Role> {

  constructor(private http: HttpClient) {
    super(`${environment.baseApiUrl}${environment.apiUrl.usersWs}/roles`, http); // TODO: Change this when GenericRestService<> changes.
  }

  getCategory(): Observable<RightsCategory[]> {
    return this.http.get<RightsCategory[]>(this.baseUrl + '/rights/categories');
  }

  getRoles(): Observable<Role[]> {
    return this.http.get<Role[]>(this.baseUrl + '/rolesList');
  }
}
