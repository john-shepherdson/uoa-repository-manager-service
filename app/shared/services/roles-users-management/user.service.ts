import { environment } from 'src/environments/environment';
import {GenericRestService} from '../generic-rest.service';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { RtaUser } from '../../models/rta-user.interface';
import { UserAccess } from '../../models/user-access.interface';
import { AssignUpdateRole } from '../../models/request/assign-update-role.interface';
import { UserAutoComplete } from '../../models/response/user-autocomplete.interface';
import { IPowerClient } from '../../models/ipower-client.interface';

@Injectable({
  providedIn: 'root'
})
export class UsersService extends GenericRestService<RtaUser> {

  constructor(private http: HttpClient) {
    super(`${environment.baseApiUrl}${environment.apiUrl.usersWs}/users`, http); // TODO: Change this when GenericRestService<> changes.
  }

  assignNewRole(assignUpdateRole: AssignUpdateRole): Observable<UserAccess> {
    return this.http.post<UserAccess>(this.baseUrl + '/assignRoleToUser',assignUpdateRole);
  }

  disableUserRole(id:number): Observable<UserAccess> {
    return this.http.put<UserAccess>(this.baseUrl + '/disableUserRole/' + id, { responseType: 'text' });
  }

  getUserCodeAutoComplete(code: string): Observable<UserAutoComplete[]> {
    return this.http.get<UserAutoComplete[]>(this.baseUrl + '/autocomplete/code' , {params: {code}});
  }

  getUserNameAutocomplete(name: string): Observable<UserAutoComplete[]> {
    return this.http.get<UserAutoComplete[]>(this.baseUrl + '/autocomplete/name' , {params: {name}});
  }

  getUserSurnameAutoComplete(surname: string): Observable<UserAutoComplete[]> {
    return this.http.get<UserAutoComplete[]>(this.baseUrl + '/autocomplete/surname' , {params: {surname}});
  }

  getUserEmailAutoComplete(email: string): Observable<UserAutoComplete[]> {
    return this.http.get<UserAutoComplete[]>(this.baseUrl + '/autocomplete/email' , {params: {email}});
  }

  getClientsByCode(code: string): Observable<IPowerClient[]> {
    return this.http.get<IPowerClient[]>(this.baseUrl + '/clientsByCodeOnly' , {params: {code}});
  }
}
