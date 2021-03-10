import { TemplateFormComponent } from './../../forms/template-form/template-form.component';
import { TemplatesService } from 'src/app/shared/services/administration/templates.service';
import { EventEmitter, Input, Output, ViewChild } from '@angular/core';
import { Component, OnInit } from '@angular/core';
import { Template } from 'src/app/shared/models/template.interface';
import { Page } from '../../../../shared/models/paging/page.interface';
import { ErrorHandlingService } from 'src/app/shared/services/error-handling/error-handling.service';
import { USER_RIGHTS } from 'src/app/shared/enums/USER_RIGHTS.enum';
import { AuthService } from 'src/app/shared/services/auth.service';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-templates-search',
  templateUrl: './templates-search.component.html',
  styleUrls: ['./templates-search.component.scss']
})
export class TemplatesSearchComponent implements OnInit {

  @ViewChild(TemplateFormComponent) private templateForm: TemplateFormComponent;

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

  @Output() searchResults = new EventEmitter<Page<Template>>();
  @Output() loading = new EventEmitter<boolean>();
  @Output() searchInitiated = new EventEmitter<boolean>();

  _value : {page: number , offset: number};

  // Dictated by the expectations of our backend. TODO: Use interface.
  lastSearchCriteria: {
    docClassificationId: number;
    clientId: string;
    categoryName: string;
    categoryCode: string;
    abbyyTemplate: string;
  };

  constructor(
    private templatesService: TemplatesService,
    private authService: AuthService,
    private errorHandlingService: ErrorHandlingService
  ) { }

  ngOnInit(): void {
  }

  clear() {
    this.templateForm.resetForm();
  }

  searchButtonClicked() {

    this.searchInitiated.emit(true);

    // Remember the search for future pagination/whatever requests.
    let templateFormValue: Template = this.templateForm.formValue();

    let docClassId = templateFormValue.documentClassification ? templateFormValue.documentClassification.classificationId : null;
    let clientId = templateFormValue.client ? templateFormValue.client.id : ''
    let catName = templateFormValue.category ? templateFormValue.category.categoryName : '';
    let catCode = templateFormValue.category ? templateFormValue.category.categoryCode : '';
    let abbyyTempCode = templateFormValue.abbyyTemplate;

    this.lastSearchCriteria = {
      docClassificationId: docClassId,
      clientId: clientId as any,
      categoryName: catName,
      categoryCode: catCode,
      abbyyTemplate: abbyyTempCode
    }

    // Then actually search.
    this.search();
  }

  search(pageNumber = 0, pageSize = 10) {
    this.loading.emit(true);

    if (!this.lastSearchCriteria) {
      return;
    }

    this.templatesService.searchByCriteriaPaged(pageNumber, pageSize, this.lastSearchCriteria, 'search').subscribe(
      (results: Page<Template>) => {
      this.searchResults.emit(results);
      this.loading.emit(false);
    },
      err => {
        this.loading.emit(false);
        this.errorHandlingService.showHttpResponseError(err);
      });
  }

  canPreviewAllTemplates(): boolean {
    return this.authService.userHasRightForClient(USER_RIGHTS.I01, environment.globalRightsClientID);
  }
}
