import { ActivatedRoute } from '@angular/router';
import { environment } from './../../../../environments/environment.dev-docker';
import { USER_RIGHTS } from './../../../shared/enums/USER_RIGHTS.enum';
import { InvoiceProcessesRouterParams } from './../../../shared/models/invoice-processes-router-params.interface';
import { InvoiceProcessCriteriaInterface } from './../../../shared/models/invoice-process-search-criteria.interface';
import { UtilsService } from './../../../shared/utils/utils.service';
import { InvoiceProcessesService } from './../../../shared/services/invoice-processes.service';
import { AuthService } from './../../../shared/services/auth.service';
import { FormBuilder } from '@angular/forms';
import { Component, OnInit, ViewChild } from '@angular/core';
import { InvoiceProcessingComponent } from '../invoice-processing/invoice-processing.component';
import { SearchListStateService } from 'src/app/shared/back-button/search-list-state.service';

@Component({
  selector: 'app-invoice-process-management',
  templateUrl: './invoice-process-management.component.html',
  styleUrls: ['./invoice-process-management.component.scss']
})
export class InvoiceProcessManagementComponent implements OnInit {

  documentRequest: InvoiceProcessCriteriaInterface;
  valueForm : InvoiceProcessCriteriaInterface;
  searchCriteriaForm = this.fb.group({
    userId: [this.auth.userDetails.id],
    fromDate: [null],
    toDate: [null],
    docClassification: [null],
    fileCode: [null],
    fileType: [null],
    processId: [null],
    processStatus: [null],
    ipowerClientName: [null],
    ipowerClientCode: [null],
    personalData: [null],
    username: [null]
  });

  parameters: InvoiceProcessesRouterParams = { clientCode: null, docClassification: null };
  isFirstSearch: boolean = true;
  userPressedBack: boolean;
  documentRequestOutput: InvoiceProcessCriteriaInterface;

  constructor(public route: ActivatedRoute, public fb: FormBuilder, public auth: AuthService, public invoice: InvoiceProcessesService, public utils: UtilsService, private searchListState: SearchListStateService) { }

  ngOnInit(): void {
    console.log(this.searchListState);
    this.route.params.subscribe(params => {
      this.parameters.clientCode = params.clientId || null;
      this.parameters.docClassification = params.type ? parseInt(params.type) : null;
      this.userPressedBack = params.userPressedBack;
    });
    if(this.parameters.clientCode || this.parameters.docClassification){
      this.searchByCriteria();
    }
    if(this.userPressedBack){
      this.searchByCriteria();
    }else{
      this.searchListState.resetLastPage();
    }
  }

  public formValue(): InvoiceProcessCriteriaInterface {
    this.valueForm = this.searchCriteriaForm.value;

    let formValue: InvoiceProcessCriteriaInterface = {
      userId: this.auth.userDetails ? this.auth.userDetails.id.toString() : '',
      fromDate: this.valueForm?.fromDate ? new Date(Date.UTC(this.valueForm.fromDate?.getFullYear(), this.valueForm.fromDate?.getMonth(), this.valueForm.fromDate?.getDate())) : null,
      toDate: this.valueForm?.toDate ? new Date(Date.UTC(this.valueForm.toDate?.getFullYear(), this.valueForm.toDate?.getMonth(), this.valueForm.toDate?.getDate() + 1)) : null,
      docClassification: this.valueForm?.docClassification ? this.valueForm.docClassification : null,
      fileCode:this.valueForm?.fileCode ? this.valueForm?.fileCode: null ,
      fileType:this.valueForm?.fileType ? this.valueForm?.fileType: null,
      processId:this.valueForm?.processId ? this.valueForm?.processId : null ,
      processStatus: this.valueForm?.processStatus ?  this.valueForm?.processStatus : null,
      ipowerClientName: this.valueForm?.ipowerClientName ? this.valueForm?.ipowerClientName : null ,
      ipowerClientCode: this.valueForm?.ipowerClientCode ? this.valueForm?.ipowerClientCode : null  ,
      personalData: this.valueForm?.personalData ? this.valueForm?.personalData : null ,
      username: this.valueForm?.username ? this.valueForm?.username : null
    }
    formValue?.toDate?.setMilliseconds(this.valueForm.toDate?.getMilliseconds() -1);

    return formValue;
  }

  searchButton(): void {
    this.searchListState.resetLastPage();
    this.searchListState.clearState();
    this.searchByCriteria();
  }

  searchByCriteria(): void {
    if (this.parameters?.docClassification && this.isFirstSearch) {
      this.searchCriteriaForm.get('docClassification').patchValue(this.parameters.docClassification);
    }
    if (this.parameters?.clientCode && this.isFirstSearch) {
      this.searchCriteriaForm.get('ipowerClientCode').patchValue(this.parameters.clientCode);
    }
    this.isFirstSearch = false;
    let verificationRulesSearchFormValue: InvoiceProcessCriteriaInterface = this.formValue();
    this.documentRequest = verificationRulesSearchFormValue;
  }


  passOutputDocument(documentRequestOutput) {
    this.documentRequestOutput = documentRequestOutput;
    this.searchCriteriaForm?.patchValue(this.documentRequestOutput);
  }

  clear() {
    this.searchCriteriaForm.reset({
      userId: this.searchCriteriaForm.get('userId').value
    });
  }

  canPreviewByUA(): boolean {
    return this.auth.userRights.find(rdc => USER_RIGHTS.D02.isGrantedToUser(rdc.rights)) != null;
  }

  canPreviewAll(): boolean {
    return this.auth.userHasRightForClient(USER_RIGHTS.D01, environment.globalRightsClientID);
  }
}
