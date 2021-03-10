import {Component, OnInit, ViewChild} from '@angular/core';
import {InboxSearchFormComponent} from './inbox-search-form/inbox-search-form.component';
import {InboxDocumentsTableComponent} from './inbox-documents-table/inbox-documents-table.component';
import {DialogService} from 'primeng/dynamicdialog';
import {InboxSearchCriteriaInterface} from '../../../shared/models/inbox-search-criteria.interface';
import { delay } from 'rxjs/operators';
import { AuthService } from 'src/app/shared/services/auth.service';
import { USER_RIGHTS } from 'src/app/shared/enums/USER_RIGHTS.enum';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-inbox-management',
  templateUrl: './inbox-management.component.html',
  styleUrls: ['./inbox-management.component.scss']
})
export class InboxManagementComponent implements OnInit {

  // tslint:disable-next-line:variable-name
  private _inboxDocumentsTableComponent: InboxDocumentsTableComponent;
  documentRequest: InboxSearchCriteriaInterface;

  constructor(public auth: AuthService) {
  }

  @ViewChild(InboxSearchFormComponent, {static: false})
  inboxSearchFormComponent: InboxSearchFormComponent;

  @ViewChild(InboxDocumentsTableComponent, {static: false})
  set inboxDocumentsTableComponent(value: InboxDocumentsTableComponent) {
    if (value) {
      this._inboxDocumentsTableComponent = value;
      // this._inboxDocumentsTableComponent.documentRequest = this.inboxSearchFormComponent.searchCriteriaForm.value;
    }
  }


  get inboxDocumentsTableComponent(): InboxDocumentsTableComponent {
    return this._inboxDocumentsTableComponent;
  }

  ngOnInit(): void {
  }

  searchByCriteria(): void {

    this.documentRequest = this.inboxSearchFormComponent.searchCriteriaForm.value;
    if (this.inboxDocumentsTableComponent) {
      this._inboxDocumentsTableComponent.documentRequest = this.inboxSearchFormComponent.searchCriteriaForm.value;
    }
  }

  clear() {
    this.inboxSearchFormComponent.resetForm();
  }

  canPreviewByUA(): boolean {
    return this.auth.userRights.find(rdc => USER_RIGHTS.C01.isGrantedToUser(rdc.rights)) != null;
  }

  canPreviewAll(): boolean {
    return this.auth.userHasRightForClient(USER_RIGHTS.C03, environment.globalRightsClientID);
  }
}
