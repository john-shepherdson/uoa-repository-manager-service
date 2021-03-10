import { RtaUser } from './../models/rta-user.interface';
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { USER_ACCESS_STATUS } from '../enums/USER_ACCESS_STATUS.enum';


@Injectable({
  providedIn: 'root'
})
export class ApiService {

  constructor(private http: HttpClient) { }

  private apiUrl = `${environment.baseApiUrl}${environment.apiUrl.usersWs}`;

  getUserByEmail(email: string, userAccessesStatus: USER_ACCESS_STATUS = null): Observable<RtaUser> {
    const url = `${this.apiUrl}/users/userByEmail`;

    // Include the 'userAccessesStatus' query-param ONLY if it was provided.
    let myParams;
    if (userAccessesStatus != null) {
      myParams = {
        email: email,
        userAccessesStatus: userAccessesStatus
      }
    } else {
      myParams = {
        email: email
      }
    }

    return this.http.get<RtaUser>(url, { params: myParams });
  }
}
