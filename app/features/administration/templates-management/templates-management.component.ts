import { AuthService } from './../../../shared/services/auth.service';
import { Component, OnInit } from '@angular/core';
import { Template } from 'src/app/shared/models/template.interface';
import { Page } from '../../../shared/models/paging/page.interface';
import { USER_RIGHTS } from 'src/app/shared/enums/USER_RIGHTS.enum';
import { environment } from 'src/environments/environment';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-templates-management',
  templateUrl: './templates-management.component.html',
  styleUrls: ['./templates-management.component.scss']
})
export class TemplatesManagementComponent implements OnInit {

  displayTemplateCreationDialog = false;
  searchResults: Page<Template>;
  paginationEventRequest: { page: number, offset: number } = { page: 0, offset: 10 };
  header: string;
  valueOfTableChanged: any;
  loading: boolean;

  constructor(private authService: AuthService, private translate: TranslateService) { }

  ngOnInit(): void {
  }

  searchMade(results): void {
    this.searchResults = results;
  }

  paginationEvent(paginationEvent): void {
    this.paginationEventRequest = paginationEvent;
  }

  passLoadingForTable(loading) {
    this.loading = loading;
  }

  canAddNewTemplate(): boolean {
    return this.authService.userHasRightForClient(USER_RIGHTS.I02, environment.globalRightsClientID);
  }

  addTemplate(): void {
    this.header = this.translate.instant('ADD-NEW-TEMPLATE');
    this.displayTemplateCreationDialog = true;
  }

  passEvent(passEvent: any) {
    if (passEvent) {
      this.valueOfTableChanged = passEvent;
    }
  }

  passloading(loading) {
    this.loading = loading;
  }
}
