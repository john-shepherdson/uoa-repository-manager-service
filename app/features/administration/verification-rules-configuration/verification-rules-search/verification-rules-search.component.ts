import { AuthService } from 'src/app/shared/services/auth.service';
import { ErrorHandlingService } from './../../../../shared/services/error-handling/error-handling.service';
import { VerificationRuleSearchFormValue } from './../../forms/verification-rule-search-form/verification-rule-search-form-value.interface';
import { VerificationRule } from './../../../../shared/models/verification-rule.interface';
import { VerificationRulesService } from './../../../../shared/services/administration/verification-rules.service';
import { VerificationRuleSearchFormComponent } from './../../forms/verification-rule-search-form/verification-rule-search-form.component';
import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { Page } from '../../../../shared/models/paging/page.interface';
import { USER_RIGHTS } from 'src/app/shared/enums/USER_RIGHTS.enum';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-verification-rules-search',
  templateUrl: './verification-rules-search.component.html',
  styleUrls: ['./verification-rules-search.component.scss']
})
export class VerificationRulesSearchComponent implements OnInit {

  @ViewChild(VerificationRuleSearchFormComponent) private verificationRuleSearchForm: VerificationRuleSearchFormComponent;

  @Input() set paginationEventRequest(value: { page: number, offset: number }) {

    // This setter may be called on page setup without arguments.
    if (!value) {
      return;
    }
    this._value = Object.assign(value);
    this.search(value.page, value.offset);
  }
  @Input() set valueTableChange(results: any) {
    if (results) {
      this.search(this._value.page,this._value.offset);
    }
  }

  @Output() searchResults = new EventEmitter<Page<VerificationRule>>();
  @Output() loading = new EventEmitter<boolean>();
  @Output() searchInitiated = new EventEmitter<boolean>();

  _value : {page: number , offset: number};

  lastSearchCriteria: VerificationRuleSearchFormValue;

  constructor(
    private verificationRulesService: VerificationRulesService,
    private authService: AuthService,
    private errorHandlingService: ErrorHandlingService
  ) { }

  ngOnInit(): void {

  }

  clear() {
    this.verificationRuleSearchForm.resetForm();
  }

  searchButtonClicked() {

    this.searchInitiated.emit(true);

    // Remember the search for future pagination/whatever requests.
    let verificationRulesSearchFormValue: VerificationRuleSearchFormValue = this.verificationRuleSearchForm.formValue();
    this.lastSearchCriteria = verificationRulesSearchFormValue;

    // Then actually search.
    this.search();
  }

  search(pageNumber = 0, pageSize = 10) {
    this.loading.emit(true);

    if (!this.lastSearchCriteria) {
      return;
    }

    /*
     * After realising the mistake in the UserRights we had to do some refactoring. Here, I have to add the currently logged-in user's ID to the search request.
     * I do not wish to add the user ID in the VerificationRuleSearchFormValue.interface since it doesn't make sense.
     * Neither do I want to set lastSearchCriteria's type to yet another new interface, let alone
     * a hardcoded-in-this-component object type that will not follow the changes made in VerificationRuleSearchFormValue.interface.
     * Therefore, the punchline thus is that, in the final end, you will NOT judge me.-
     */
    let whatISaidInTheComments: any = this.lastSearchCriteria;
    whatISaidInTheComments.userId = this.authService.userDetails.id;
this.loading.emit(true);

    this.verificationRulesService.searchByCriteriaPaged(pageNumber, pageSize, whatISaidInTheComments, 'search').subscribe(
      (results: Page<VerificationRule>) => {
      this.searchResults.emit(results);
      this.loading.emit(false);
    },
      err => {
        this.loading.emit(false);
        this.errorHandlingService.showHttpResponseError(err);
      });
  }

  canPreviewByUA() : boolean{
    return this.authService.userRights.find(rdc => USER_RIGHTS.B02.isGrantedToUser(rdc.rights)) != null;
  }

  canPreviewAll(): boolean{
    return this.authService.userHasRightForClient(USER_RIGHTS.B01, environment.globalRightsClientID);
  }
}
