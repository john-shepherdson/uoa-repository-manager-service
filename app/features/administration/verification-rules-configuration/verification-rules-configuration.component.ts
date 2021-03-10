import { Right } from './../../../shared/models/right.interface';
import { USER_RIGHTS } from './../../../shared/enums/USER_RIGHTS.enum';
import { AuthService } from 'src/app/shared/services/auth.service';
import { VerificationRule } from './../../../shared/models/verification-rule.interface';
import { Component, OnInit } from '@angular/core';
import { Page } from '../../../shared/models/paging/page.interface';
import { TranslateService } from '@ngx-translate/core';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-verification-rules-configuration',
  templateUrl: './verification-rules-configuration.component.html',
  styleUrls: ['./verification-rules-configuration.component.scss']
})
export class VerificationRulesConfigurationComponent implements OnInit {

  displayTemplateCreationDialog = false;
  searchResults: Page<VerificationRule>;
  paginationEventRequest: { page: number, offset: number };
  header: string;
  valueOfTableChanged: any;
  loading: boolean;

  constructor(private authService: AuthService, private translate: TranslateService) { }

  ngOnInit(): void {
  }

  searchMade(results) {
    this.searchResults = results;
  }

  passLoadingForTable(loading) {
    this.loading = loading;
  }

  paginationEvent(paginationEvent) {
    this.paginationEventRequest = paginationEvent;
  }

  addRule(): void {
    this.header = this.translate.instant('ADD-NEW-RULE');
    this.displayTemplateCreationDialog = true;
  }

  /*
   * What would you do if they told you that, "if the user cannot add rules, disable this button", but the "add-new-rule" right is granted on a per-client basis?
   * But of course, you would check to see if the "add-new-rule" right is granted for ANY client and, if so, you would then allow him to proceed.
   */
  canAddAnyRule(): boolean {
    return this.authService.userHasRightForClient(USER_RIGHTS.B03, environment.globalRightsClientID);
  }

  passEvent(passEvent: any) {
    if (passEvent) {
      this.valueOfTableChanged = passEvent;
  }

}


}
