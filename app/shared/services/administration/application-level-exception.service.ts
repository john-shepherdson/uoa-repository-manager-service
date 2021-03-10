import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { environment } from "src/environments/environment";
import { SystemException } from "../../models/system-exception.interface";
import { GenericRestService } from "../generic-rest.service";

@Injectable({
  providedIn: 'root'
})
export class ApplicationLevelExceptionService extends GenericRestService<SystemException> {

  constructor(private http: HttpClient) {
    super(`${environment.baseApiUrl}${environment.apiUrl.documentsProcessesWs}/exceptions`, http);
  }

}
