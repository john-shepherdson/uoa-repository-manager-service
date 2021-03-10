import { TranslateService } from '@ngx-translate/core';
import { MessageService } from 'primeng/api';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class NotificationsHandlingService {

  constructor(private messageService: MessageService, private translate: TranslateService) { }

  public showSuccess(title: string, message: string): void {
    this.messageService.add({
      severity: 'success',
      summary: title,
      detail: message
    });
  }

  public showCreateRoleSuccess(): void {
    this.showSuccess(this.translate.instant('RTA_SUCCESS.CREATE_SUCCESS'), this.translate.instant('RTA_SUCCESS.ROLE_CREATE'));
  }

  public showUpdateRoleSuccess(): void {
    this.showSuccess(this.translate.instant('RTA_SUCCESS.UPDATE_SUCCESS'), this.translate.instant('RTA_SUCCESS.ROLE_UPDATE'));
  }

  public showUpdateRightsSuccess(): void {
    this.showSuccess(this.translate.instant('RTA_SUCCESS.UPDATE_SUCCESS'), this.translate.instant('RTA_SUCCESS.RIGHTS_UPDATE'));
  }

  public showRoleToggleStatusSuccess(status: boolean): void {
    const msg = status ? this.translate.instant('RTA_SUCCESS.ROLE_ENABLED') : this.translate.instant('RTA_SUCCESS.ROLE_DISABLED');
    this.showSuccess(this.translate.instant('RTA_SUCCESS.TITLE_SUCCESS'), msg);
  }

  public showVerificationCompletedSuccess(): void {
    this.showSuccess(this.translate.instant('RTA_SUCCESS.TITLE_SUCCESS'), this.translate.instant('RTA_SUCCESS.VERIFICATION_COMPLETED'));
  }

  public showUpdateCategorySuccess(): void {
    this.showSuccess(this.translate.instant('RTA_SUCCESS.UPDATE_SUCCESS'), this.translate.instant('RTA_SUCCESS.CATEGORY_UPDATE'));
  }

  public showUpdateConfiguratorParameterSuccess(): void {
    this.showSuccess(this.translate.instant('RTA_SUCCESS.UPDATE_SUCCESS'), this.translate.instant('RTA_SUCCESS.CONFIGURATOR_PARAMETER_UPDATE'));
  }

  public showCreateNewCategorySuccess(): void {
    this.showSuccess(this.translate.instant('RTA_SUCCESS.CREATE_SUCCESS'), this.translate.instant('RTA_SUCCESS.CATEGORY_CREATE'));
  }

  public showCreateNewTemplateSuccess(): void {
    this.showSuccess(this.translate.instant('RTA_SUCCESS.CREATE_SUCCESS'), this.translate.instant('RTA_SUCCESS.TEMPLATE_CREATE'));
  }

  public showUpdateTemplateSuccess(): void {
    this.showSuccess(this.translate.instant('RTA_SUCCESS.UPDATE_SUCCESS'), this.translate.instant('RTA_SUCCESS.TEMPLATE_UPDATE'));
  }

  public showCreateNewVerificationRuleSuccess(): void {
    this.showSuccess(this.translate.instant('RTA_SUCCESS.CREATE_SUCCESS'), this.translate.instant('RTA_SUCCESS.VERIFICATION_RULE_CREATE'));
  }

  public showUpdateVerificationRuleSuccess(): void {
    this.showSuccess(this.translate.instant('RTA_SUCCESS.UPDATE_SUCCESS'), this.translate.instant('RTA_SUCCESS.VERIFICATION_RULE_UPDATE'));
  }

  public showDisableUserRoleSuccess(): void {
    this.showSuccess(this.translate.instant('RTA_SUCCESS.TITLE_SUCCESS'), this.translate.instant('RTA_SUCCESS.DISABLE_USER_ROLE_SUCCESS'));
  }

  public showAssignmentNewRoleSuccess(): void {
    this.showSuccess(this.translate.instant('RTA_SUCCESS.TITLE_SUCCESS'), this.translate.instant('RTA_SUCCESS.ASSIGNMENT_ROLE_SUCCESS'));
  }

  public showOnIgnoreFileSuccess(): void {
    this.showSuccess(this.translate.instant('RTA_SUCCESS.TITLE_SUCCESS'), this.translate.instant('RTA_SUCCESS.IGNORE_FILE_SUCCESS'));
  }

  public showOnForwardSuccess(): void {
    this.showSuccess(this.translate.instant('RTA_SUCCESS.TITLE_SUCCESS'), this.translate.instant('RTA_SUCCESS.FORWARD_SUCCESS_ABBY'));
  }

  public showOnClassifySuccess(): void {
    this.showSuccess(this.translate.instant('RTA_SUCCESS.TITLE_SUCCESS'), this.translate.instant('RTA_SUCCESS.CLASSIFY_SUCCESS'));
  }

  public showUpdateTimeIntervalsSuccess(): void {
    this.showSuccess(this.translate.instant('RTA_SUCCESS.UPDATE_SUCCESS'), this.translate.instant('RTA_SUCCESS.TIME_INTERVAL_UPDATE'));
  }

  public showRescheduleSuccess(): void {
    this.showSuccess(this.translate.instant('RTA_SUCCESS.TITLE_SUCCESS'), this.translate.instant('RTA_SUCCESS.RESCHEDULE_SUCCESS'));
  }

  public showHighPrioritySuccess(): void {
    this.showSuccess(this.translate.instant('RTA_SUCCESS.TITLE_SUCCESS'), this.translate.instant('RTA_SUCCESS.HIGH_PRIORITY_SUCCESS'));
  }

  public showReclassifyRecordsSuccess(): void {
    this.showSuccess(this.translate.instant('RTA_SUCCESS.TITLE_SUCCESS'), this.translate.instant('RTA_SUCCESS.RECLASSIFY_RECORD_SUCCESS'));
  }

  public showRecalculateExceptionSuccess(): void {
    this.showSuccess(this.translate.instant('RTA_SUCCESS.TITLE_SUCCESS'), this.translate.instant('RTA_SUCCESS.RECALCULATE_EXCEPTIONS_SUCCESS'));
  }

  public showDeleteCategorySuccess(): void {
    this.showSuccess(this.translate.instant('RTA_SUCCESS.TITLE_SUCCESS'), this.translate.instant('RTA_SUCCESS.DELETE_CATEGORY_SUCCESS'));
  }

  public showCreateCategorySuccess(): void {
    this.showSuccess(this.translate.instant('RTA_SUCCESS.TITLE_SUCCESS'), this.translate.instant('RTA_SUCCESS.CATEGORY_CREATE_SUCCESS'));
  }

  public showDeleteTemplateSuccess(): void {
    this.showSuccess(this.translate.instant('RTA_SUCCESS.TITLE_SUCCESS'), this.translate.instant('RTA_SUCCESS.TEMPLATE_DELETE_SUCCESS'));
  }

  public showDeleteVerificationSuccess(): void {
    this.showSuccess(this.translate.instant('RTA_SUCCESS.TITLE_SUCCESS'), this.translate.instant('RTA_SUCCESS.VERIFICATION_DELETE_SUCCESS'));
  }

  public showUpdateRoleStatusSuccess(): void {
    this.showSuccess(this.translate.instant('RTA_SUCCESS.UPDATE_SUCCESS'), this.translate.instant('RTA_SUCCESS.ROLE_STATUS_UPDATE'));
  }

  public showDeleteRoleSuccess(): void {
    this.showSuccess(this.translate.instant('RTA_SUCCESS.TITLE_SUCCESS'), this.translate.instant('RTA_SUCCESS.ROLE_STATUS_DELETE'));
  }

  public showAlteryxRecalculation(): void {
    this.showSuccess(this.translate.instant('RTA_SUCCESS.TITLE_SUCCESS'), this.translate.instant('RTA_SUCCESS.ALTERYX-RECALCULATION'));
  }

  public showAbbyVerification(): void {
    this.showSuccess(this.translate.instant('RTA_SUCCESS.TITLE_SUCCESS'), this.translate.instant('RTA_SUCCESS.ABBYY-VERIFICATION'));
  }

  public showProcessCancelation(): void {
    this.showSuccess(this.translate.instant('RTA_SUCCESS.TITLE_SUCCESS'), this.translate.instant('RTA_SUCCESS.PROCESS-CANCELATION'));
  }

  public showProcessComplete(): void {
    this.showSuccess(this.translate.instant('RTA_SUCCESS.TITLE_SUCCESS'), this.translate.instant('RTA_SUCCESS.PROCESS-COMPLETED'));
  }


}
