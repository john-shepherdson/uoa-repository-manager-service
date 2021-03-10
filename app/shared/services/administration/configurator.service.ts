import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {environment} from '../../../../environments/environment';
import {Observable} from 'rxjs';
import {ConfiguratorParameter} from '../../models/configurator-parameter.interface';
import {GenericRestService} from '../generic-rest.service';

@Injectable({
  providedIn: 'root'
})
export class ConfiguratorService extends GenericRestService<ConfiguratorParameter>  {

  constructor(private http: HttpClient) {
    super(`${environment.baseApiUrl}${environment.apiUrl.configurationWs}/platform-configurations`, http);
  }

  getConfiguratorParameters(): Observable<ConfiguratorParameter[]> {
    return this.http.get<ConfiguratorParameter[]>(this.baseUrl + `/all`);
  }

  public updateConfiguratorParameter(parameter: ConfiguratorParameter) {

    // Create the model required by the backend ('CreateCategoryRequestModel') before using the generic create method.
    const updateParameterRequestModel = {
      configurationId: parameter.configurationId,
      configurationVariable: parameter.configurationVariable,
      variableType: parameter.variableType,
      integerValue: parameter.integerValue,
      stringValue: parameter.stringValue
    };

    // return super.update(updateParameterRequestModel);
    return this.http.put(`${this.baseUrl}/` + parameter.configurationId, updateParameterRequestModel);
  }
}
