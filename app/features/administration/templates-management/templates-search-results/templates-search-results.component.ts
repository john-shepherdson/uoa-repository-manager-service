import { AuthService } from './../../../../shared/services/auth.service';
import { TemplatesService } from 'src/app/shared/services/administration/templates.service';
import { Template } from './../../../../shared/models/template.interface';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { ConfirmationService, LazyLoadEvent } from 'primeng/api';
import { Page } from '../../../../shared/models/paging/page.interface';
import { USER_RIGHTS } from 'src/app/shared/enums/USER_RIGHTS.enum';
import { environment } from 'src/environments/environment';
import { TranslateService } from '@ngx-translate/core';
import { NotificationsHandlingService } from 'src/app/shared/services/notifications-handling/notifications-handling.service';

@Component({
  selector: 'app-templates-search-results',
  templateUrl: './templates-search-results.component.html',
  styleUrls: ['./templates-search-results.component.scss']
})
export class TemplatesSearchResultsComponent implements OnInit {

  @Output() paginationEvent = new EventEmitter<{ page: number, offset: number }>(); // TODO: Use interface.
  @Output() valueChange = new EventEmitter<any>();
  @Input() loading: boolean;
  @Input() set searchResultsPage(results: Page<Template>) {

    // This setter may be called on page setup without arguments.
    if (!results) {
      return;
    }

    this._searchResultsPage = results;
    this.totalRecords = results.totalElements;
  }

  _searchResultsPage: Page<Template>;
  totalRecords: number;
  rows: number = 10;
  header: string;

  displayEditTemplateDialog: boolean;
  templateToEdit: Template;

  constructor(
    private templatesService: TemplatesService,
    private authService: AuthService,
    private translate: TranslateService,
    private confirmationService: ConfirmationService,
    private notificationHandling: NotificationsHandlingService
  ) { }

  ngOnInit(): void {
  }

  onLazyLoad(event: LazyLoadEvent) {
    let pageToRequest = Math.floor(event.first / event.rows);
    let pageSize = event.rows;

    this.paginationEvent.emit({ page: pageToRequest, offset: pageSize });
  }

  edit(template: Template) {
    this.header = this.translate.instant('EDIT-TEMPLATE');
    this.templateToEdit = template;
    this.displayEditTemplateDialog = true;
  }

  cancelEditTemplate() {
    this.displayEditTemplateDialog = false;
    this.templateToEdit = null;
  }

  delete(template: Template): void {
    this.confirmationService.confirm({
      accept: () => {
        this.templatesService.delete(template.id).subscribe((success) => {
        this.valueChange.emit(success);
        this.notificationHandling.showDeleteTemplateSuccess();
       },

          (error) => console.error(error)
        );
        // Actual logic to perform a confirmation
      }, reject: () => {

      }
    });
  }

  /*
   * UserRights-check Methods
   */
  canEditTemplates(): boolean {
    return this.authService.userHasRightForClient(USER_RIGHTS.I03, environment.globalRightsClientID);
  }

  canDeleteTemplates(): boolean {
    return this.authService.userHasRightForClient(USER_RIGHTS.I04, environment.globalRightsClientID);
  }

  passEvent(passEvent : any) {
    if(passEvent){
      this.valueChange.emit(passEvent);
  }
  }
}
