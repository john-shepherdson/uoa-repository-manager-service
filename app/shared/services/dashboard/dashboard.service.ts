import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, } from 'rxjs';
import { environment } from 'src/environments/environment';
import { GenericRestService } from 'src/app/shared/services/generic-rest.service';
import { AuthService } from 'src/app/shared/services/auth.service';
import { DashboardSection } from 'src/app/shared/models/dashboard-section.interface';


@Injectable({
  providedIn: 'root'
})
export class DashboardService extends GenericRestService<DashboardSection> {

  constructor(private http: HttpClient, private authService: AuthService) {
    super(`${environment.baseApiUrl}${environment.apiUrl.documentsProcessesWs}/dashboard`, http);
  }

  getDashboardSections(sectionType: string, sectionPage: string, sectionOffset: string, clients: string[]) {
    const parameters = { 
      page: sectionPage,
      offset: sectionOffset,
    };

    const data = {
      userId: this.authService?.userDetails?.id?.toString(), 
      type: sectionType,
      clients: clients,
    };

    return this.http.post<DashboardSection[]>(this.baseUrl, data, { params: parameters });
  }

}
