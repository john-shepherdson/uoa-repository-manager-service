import { TemplatesManagementComponent } from './administration/templates-management/templates-management.component';
import { SharedModule } from './../shared/shared.module';
import { PrimengSharedModule } from './../shared/primeng-shared/primeng-shared.module';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FeaturesRoutingModule } from './features-routing.module';
import { WelcomeComponent } from './welcome/welcome.component';
import { AdministrationComponent } from './administration/administration.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { RolesManagementComponent } from './roles/roles-management/roles-management.component';
import { RightsPerRoleComponent } from './roles/roles-management/rights-per-role/rights-per-role.component';
import { RightsProcessesComponent } from './roles/roles-management/rights-per-role/rights-processes/rights-processes.component';
import { LoginComponent } from './login/login.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { InboxManagementComponent } from './inbox/inbox-management/inbox-management.component';
import { InboxSearchFormComponent } from './inbox/inbox-management/inbox-search-form/inbox-search-form.component';
import { InboxDocumentsTableComponent } from './inbox/inbox-management/inbox-documents-table/inbox-documents-table.component';
import { IgnoreFileDialogComponent } from './inbox/inbox-management/inbox-dialogs/ignore-file-dialog/ignore-file-dialog.component';
import { ForwardFileToAbbyForRecognitionDialogComponent } from './inbox/inbox-management/inbox-dialogs/forward-file-to-abby-for-recognition-dialog/forward-file-to-abby-for-recognition-dialog.component';
import { EditFileClassAndQeueToAbbyForRecognitionDialogComponent } from './inbox/inbox-management/inbox-dialogs/edit-file-class-and-qeue-to-abby-for-recognition-dialog/edit-file-class-and-qeue-to-abby-for-recognition-dialog.component';
import { DialogService } from 'primeng/dynamicdialog';
import { NgxDocViewerModule } from 'ngx-doc-viewer';
import { InvoiceProcessManagementComponent } from './invoice-processes/invoice-process-management/invoice-process-management.component';
import { InvoiceProcessSearchFormComponent } from './invoice-processes/invoice-process-management/invoice-process-search-form/invoice-process-search-form.component';
import { InvoiceProcessTableComponent } from './invoice-processes/invoice-process-management/invoice-process-table/invoice-process-table.component';
import { FileViewerPopupComponent } from './inbox/inbox-management/inbox-dialogs/file-viewer-popup/file-viewer-popup.component';
import { FileDownloadSearchComponent } from './file-download/file-download-scheduler/file-download-search/file-download-search.component';
import { FileDownloadRealTimeMonitorComponent } from './file-download/file-download-scheduler/file-download-real-time-monitor/file-download-real-time-monitor.component';
import { FileDownloadExecutionInfoComponent } from './file-download/file-download-scheduler/file-download-execution-info/file-download-execution-info.component';
import { FileDownloadSchedulerComponent } from './file-download/file-download-scheduler/file-download-scheduler.component';
import { FileDownloadConfigurationsComponent } from './file-download/file-download-scheduler/file-download-configurations/file-download-configurations.component';
import { FileTableDialogComponent } from './file-download/file-download-scheduler/file-download-real-time-monitor/file-table-dialog/file-table-dialog.component';
import { FileDownloadSchedulerConfigurationsDialogComponent } from './file-download/file-download-scheduler/file-download-configurations/file-download-scheduler-configurations-dialog/file-download-scheduler-configurations-dialog.component';
import { CategoriesManagementComponent } from './administration/categories-management/categories-management.component';
import { VerificationRulesConfigurationComponent } from './administration/verification-rules-configuration/verification-rules-configuration.component';
import { CategoriesSearchComponent } from './administration/categories-management/categories-search/categories-search.component';
import { CategoriesSearchResultsComponent } from './administration/categories-management/categories-search-results/categories-search-results.component';
import { TemplatesSearchComponent } from './administration/templates-management/templates-search/templates-search.component';
import { TemplatesSearchResultsComponent } from './administration/templates-management/templates-search-results/templates-search-results.component';
import { VerificationRulesSearchComponent } from './administration/verification-rules-configuration/verification-rules-search/verification-rules-search.component';
import { VerificationRulesSearchResultsComponent } from './administration/verification-rules-configuration/verification-rules-search-results/verification-rules-search-results.component';
import { CreateCategoryDialogComponent } from './administration/categories-management/create-category-dialog/create-category-dialog.component';
import { CreateTemplateDialogComponent } from './administration/templates-management/create-template-dialog/create-template-dialog.component';
import { CategoryFormComponent } from './administration/forms/category-form/category-form.component';
import { TemplateFormComponent } from './administration/forms/template-form/template-form.component';
import { VerificationRuleFormComponent } from './administration/forms/verification-rule-form/verification-rule-form.component';
import { CreateVerificationRuleDialogComponent } from './administration/verification-rules-configuration/create-verification-rule-dialog/create-verification-rule-dialog.component';
import { VerificationRuleSearchFormComponent } from './administration/forms/verification-rule-search-form/verification-rule-search-form.component';
import { RolesPerUserComponent } from './roles/roles-per-user/roles-per-user.component';
import { SearchUserComponent } from './roles/roles-per-user/search-user/search-user.component';
import { SearchResultsComponent } from './roles/roles-per-user/search-results/search-results.component';
import { UserRolesComponent } from './roles/roles-per-user/user-roles/user-roles.component';
import { InvoiceProcessingComponent } from './invoice-processes/invoice-processing/invoice-processing.component';
import { JournalEntriesVerificationComponent } from './invoice-processes/invoice-processing/journal-entries-verification/journal-entries-verification.component';
import { JournalPreviewDialogComponent } from './invoice-processes/invoice-processing/journal-entries-verification/journal-entries-verification-dialogs/journal-preview-dialog/journal-preview-dialog.component';
import { ProcessExceptionManipulationComponent } from './invoice-processes/invoice-processing/process-exception-manipulation/process-exception-manipulation.component';
import { ProcessUnhandledDataComponent } from './invoice-processes/invoice-processing/process-unhandled-data/process-unhandled-data.component';
import { CreateRoleComponent } from './roles/roles-management/create-role/create-role.component';
import { EditRoleComponent } from './roles/roles-management/edit-role/edit-role.component';
import { LeftPanelComponent } from './left-panel/left-panel.component';
import { VerticalMenuComponent } from './vertical-menu/vertical-menu.component';
import { HorizontalMenuComponent } from './horizontal-menu/horizontal-menu.component';
import { CardComponent } from './card/card.component';
import { JournalEditDialogComponent } from './invoice-processes/invoice-processing/journal-entries-verification/journal-entries-verification-dialogs/journal-edit-dialog/journal-edit-dialog.component';
import { PreviewUnhandledDataPopupComponent } from './invoice-processes/invoice-processing/process-unhandled-data/preview-unhandled-data-popup/preview-unhandled-data-popup.component';
import { DataCapturingAndVerificationComponent } from './invoice-processes/invoice-processing/data-capturing-and-verification/data-capturing-and-verification.component';
import { ReclassifyUnhandledDataDialogComponent } from './invoice-processes/invoice-processing/process-unhandled-data/reclassify-unhandled-data-dialog/reclassify-unhandled-data-dialog.component';
import { ExceptionDataPreviewPopupComponent } from './invoice-processes/invoice-processing/process-exception-manipulation/exception-data-preview-popup/exception-data-preview-popup.component';
import { ConfiguratorComponent } from './administration/configurator/configurator.component';
import { ConfiguratorListOfParametersComponent } from './administration/configurator/configurator-list-of-parameters/configurator-list-of-parameters.component';
import { ConfiguratorEditValueComponent } from './administration/configurator/configurator-edit-value/configurator-edit-value.component';
import { ConfiguratorFormComponent } from './administration/forms/configurator-form/configurator-form.component';
import { DashboardMetricsComponent } from './dashboard/dashboard-metrics/dashboard-metrics.component';
import { DashboardProcessesPerClientComponent } from './dashboard/dashboard-processes-per-client/dashboard-processes-per-client.component';
import { ApplicationLevelExceptionsComponent } from './administration/application-level-exceptions/application-level-exceptions.component';
import { ApplicationLevelSearchFormComponent } from './administration/application-level-exceptions/application-level-search-form/application-level-search-form.component';
import { ApplicationLevelTableComponent } from './administration/application-level-exceptions/application-level-table/application-level-table.component';
import { ApplicationLevelFormComponent } from './administration/forms/application-level-form/application-level-form.component';
import { ApplicationLevelDialogComponent } from './administration/application-level-exceptions/application-level-dialog/application-level-dialog.component';
import { MissingRecordsComponent } from './invoice-processes/invoice-processing/missing-records/missing-records/missing-records.component';
import { BreadcrumbComponent } from './breadcrumb/breadcrumb.component';
import { JournalViewDialogComponent } from './invoice-processes/invoice-processing/journal-entries-verification/journal-entries-verification-dialogs/journal-view-dialog/journal-view-dialog.component';
import { ProcessHistoryComponent } from './invoice-processes/invoice-processing/process-history/process-history.component';


@NgModule({
  declarations: [
    WelcomeComponent,
    RolesManagementComponent,
    RightsPerRoleComponent,
    RightsProcessesComponent,
    LoginComponent,
    RolesPerUserComponent,
    SearchUserComponent,
    SearchResultsComponent,
    UserRolesComponent,
    InboxManagementComponent,
    InboxSearchFormComponent,
    InboxDocumentsTableComponent,
    IgnoreFileDialogComponent,
    ForwardFileToAbbyForRecognitionDialogComponent,
    EditFileClassAndQeueToAbbyForRecognitionDialogComponent,
    FileViewerPopupComponent,
    FileDownloadSchedulerComponent,
    FileDownloadSearchComponent,
    FileDownloadRealTimeMonitorComponent,
    FileDownloadExecutionInfoComponent,
    FileDownloadConfigurationsComponent,
    FileTableDialogComponent,
    FileDownloadSchedulerConfigurationsDialogComponent,
    EditFileClassAndQeueToAbbyForRecognitionDialogComponent,
    FileViewerPopupComponent,
    InvoiceProcessManagementComponent,
    InvoiceProcessSearchFormComponent,
    InvoiceProcessTableComponent,
    CategoriesManagementComponent,
    TemplatesManagementComponent,
    VerificationRulesConfigurationComponent,
    CategoriesSearchComponent,
    CategoriesSearchResultsComponent,
    TemplatesSearchComponent,
    TemplatesSearchResultsComponent,
    VerificationRulesSearchComponent,
    VerificationRulesSearchResultsComponent,
    CreateCategoryDialogComponent,
    CreateTemplateDialogComponent,
    CategoryFormComponent,
    TemplateFormComponent,
    VerificationRuleFormComponent,
    CreateVerificationRuleDialogComponent,
    VerificationRuleSearchFormComponent,
    InvoiceProcessingComponent,
    JournalEntriesVerificationComponent,
    JournalPreviewDialogComponent,
    ProcessExceptionManipulationComponent,
    ProcessUnhandledDataComponent,
    CreateRoleComponent,
    EditRoleComponent,
    AdministrationComponent,
    DashboardComponent,
    LeftPanelComponent,
    VerticalMenuComponent,
    HorizontalMenuComponent,
    CardComponent,
    JournalEditDialogComponent,
    PreviewUnhandledDataPopupComponent,
    DataCapturingAndVerificationComponent,
    ReclassifyUnhandledDataDialogComponent,
    ExceptionDataPreviewPopupComponent,
    ConfiguratorComponent,
    ConfiguratorListOfParametersComponent,
    ConfiguratorEditValueComponent,
    ConfiguratorFormComponent,
    DashboardMetricsComponent,
    DashboardProcessesPerClientComponent,
    ApplicationLevelExceptionsComponent,
    ApplicationLevelSearchFormComponent,
    ApplicationLevelTableComponent,
    ApplicationLevelFormComponent,
    ApplicationLevelDialogComponent,
    MissingRecordsComponent,
    BreadcrumbComponent,
    JournalViewDialogComponent,
    ProcessHistoryComponent
  ],
  imports: [
    CommonModule,
    PrimengSharedModule,
    FeaturesRoutingModule,
    ReactiveFormsModule,
    SharedModule,
    FormsModule,
    NgxDocViewerModule
  ],
  providers: [DialogService]
})
export class FeaturesModule {
}
