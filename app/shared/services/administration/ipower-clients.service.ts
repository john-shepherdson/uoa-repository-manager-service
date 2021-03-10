import { GenericRestService } from './../generic-rest.service';
import { AuthService } from './../auth.service';
import { environment } from 'src/environments/environment';
import { HttpClient } from '@angular/common/http';
import { IPowerClient } from './../../models/ipower-client.interface';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class IpowerClientsService extends GenericRestService<IPowerClient> {

  constructor(private http: HttpClient, private authService: AuthService) {
    super(`${environment.baseApiUrl}${environment.apiUrl.usersWs}/users`, http);
  }

  public getClientsByUser(): Observable<IPowerClient[]> {
    return this.http.get<IPowerClient[]>(this.baseUrl + '/clientsByUser', {
      params: {
        userId: '' + this.authService.userDetails.id
      }
    });
  }

  public getClientsByNameDistinct(name: string): Observable<IPowerClient[]> {
    return this.http.get<IPowerClient[]>(this.baseUrl + '/clientsByName', {
      params: {
        name: name,
        userId: '' + this.authService.userDetails.id
      }
    });
  }

  public getClientsByNameOnly(name: string): Observable<IPowerClient[]> {
    return this.http.get<IPowerClient[]>(this.baseUrl + '/clientsByNameOnly', {
      params: {
        name: name
      }
    });
  }

  public getClientsByCodeDistinct(code: string): Observable<IPowerClient[]> {
    return this.http.get<IPowerClient[]>(this.baseUrl + '/clientsByCode', {
      params: {
        code: code,
        userId: '' + /*'CY136279'*/ this.authService.userDetails.id
      }
    });
  }

  public getClientsByCodeOnly(code: string): Observable<IPowerClient[]> {
    return this.http.get<IPowerClient[]>(this.baseUrl + '/clientsByCodeOnly', {
      params: {
        code: code
      }
    });
  }

  public getClientById(id: number): Observable<IPowerClient> {
    return this.http.get<IPowerClient>(this.baseUrl + '/clientById', {
      params: {
        id: '' + id,
        userId: '' + this.authService.userDetails.id
      }
    });
  }
}
