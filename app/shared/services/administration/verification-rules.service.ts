import { environment } from 'src/environments/environment';
import { CreateVerificationRuleFormValue } from './../../../features/administration/forms/verification-rule-form/create-verification-rule-form-value.interface';
import { VerificationRule } from './../../models/verification-rule.interface';
import { GenericRestService } from '../generic-rest.service';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { CapturingVerification } from '../../models/capturing-verification.interface';
import { JournalVerification } from '../../models/journal-verification.interface';

@Injectable({
  providedIn: 'root'
})
export class VerificationRulesService extends GenericRestService<VerificationRule> {

  constructor(private http: HttpClient) {
    super(`${environment.baseApiUrl}${environment.apiUrl.verificationRulesWs}/verifications`, http); // TODO: Change this when GenericRestService<> changes.
  }

  public createNewVerificationRule(verificationRuleFormValue: CreateVerificationRuleFormValue): Observable<VerificationRule> {

    // Create the model required by the backend ('CreateRuleRequestModel') before using the generic create method.
    let updateCategoryRequestModel = {
      id: null,
      confidenceLevelMinThreshold: verificationRuleFormValue.confidenceLevelMinThreshold,
      alteryxRoutineId: verificationRuleFormValue.alteryxRoutineId,
      clientId: verificationRuleFormValue.clientId,
      categoryId: verificationRuleFormValue.categoryId,
      verificationRuleStatus: verificationRuleFormValue.verificationRuleStatus,
      subCategoryCode: verificationRuleFormValue.subCategoryCode,
      capturingVerification: verificationRuleFormValue.capturingVerification,
      journalVerification: verificationRuleFormValue.journalVerification
    }

    return super.create(<any>updateCategoryRequestModel);
  }

  public updateVerificationRule(verificationRuleFormValue: CreateVerificationRuleFormValue): Observable<VerificationRule> {

    // Create the model required by the backend ('CreateRuleRequestModel') before using the generic create method.
    let updateCategoryRequestModel = {
      id: verificationRuleFormValue.id,
      confidenceLevelMinThreshold: verificationRuleFormValue.confidenceLevelMinThreshold,
      alteryxRoutineId: verificationRuleFormValue.alteryxRoutineId,
      clientId: verificationRuleFormValue.clientId,
      categoryId: verificationRuleFormValue.categoryId,
      verificationRuleStatus: verificationRuleFormValue.verificationRuleStatus,
      subCategoryCode: verificationRuleFormValue.subCategoryCode,
      capturingVerification: verificationRuleFormValue.capturingVerification,
      journalVerification: verificationRuleFormValue.journalVerification,
      template: verificationRuleFormValue.template
    }

    return super.update(<any>updateCategoryRequestModel);
  }

  public getCapturingVerifications(): Observable<CapturingVerification[]> {
    return this.http.get<CapturingVerification[]>(this.baseUrl + '/capturingVerifications');
  }

  public getJournalVerifications(): Observable<JournalVerification[]> {
    return this.http.get<JournalVerification[]>(this.baseUrl + '/journalVerifications');
  }
}
