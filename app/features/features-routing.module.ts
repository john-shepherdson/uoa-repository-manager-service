import { InvoiceProcessingComponent } from './invoice-processes/invoice-processing/invoice-processing.component';
import { TemplatesManagementComponent } from './administration/templates-management/templates-management.component';
import { CategoriesManagementComponent } from './administration/categories-management/categories-management.component';
import { AuthGuard } from './../shared/guards/auth.guard';
import { LoginComponent } from './login/login.component';
import { RolesManagementComponent } from './roles/roles-management/roles-management.component';
//import { WelcomeComponent } from './welcome/welcome.component';
import { AdministrationComponent } from './administration/administration.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { RolesPerUserComponent } from './roles/roles-per-user/roles-per-user.component';
import { MainPageComponent } from './../core/main-page/main-page.component';
import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { InboxManagementComponent } from './inbox/inbox-management/inbox-management.component';
import { InvoiceProcessManagementComponent } from './invoice-processes/invoice-process-management/invoice-process-management.component';
import { FileDownloadSchedulerComponent } from './file-download/file-download-scheduler/file-download-scheduler.component';
import { VerificationRulesConfigurationComponent } from './administration/verification-rules-configuration/verification-rules-configuration.component';
import { ConfiguratorComponent } from "./administration/configurator/configurator.component";
import { ApplicationLevelExceptionsComponent } from './administration/application-level-exceptions/application-level-exceptions.component';

const routes: Routes = [
  {path: '', redirectTo: '/pages', pathMatch: 'full' },
  {
    path: 'pages',
    component: MainPageComponent,
    canActivate: [],
    children: [
      { path: '', component: DashboardComponent, canActivate: [AuthGuard] },
      { path: 'dashboard', component: DashboardComponent, canActivate: [AuthGuard] },
      { path: 'inbox', component: InboxManagementComponent, canActivate: [AuthGuard] },
      { path: 'processes', component: InvoiceProcessManagementComponent, canActivate: [AuthGuard] },
      { path: 'processes/:clientId/:type', component: InvoiceProcessManagementComponent, canActivate: [AuthGuard] },
      { path: 'processes/:id', component: InvoiceProcessingComponent, canActivate: [AuthGuard] },
      { path: 'administration', component: AdministrationComponent, canActivate: [AuthGuard] },
      {
        path: 'administration',       
        children: [
          { path: 'categories-management', component: CategoriesManagementComponent, canActivate: [AuthGuard] },
          { path: 'templates-management', component: TemplatesManagementComponent, canActivate: [AuthGuard] },
          { path: 'verification-management', component: VerificationRulesConfigurationComponent, canActivate: [AuthGuard] },
          { path: 'configurator', component: ConfiguratorComponent, canActivate: [AuthGuard] },
          { path: 'application-level-exceptions', component: ApplicationLevelExceptionsComponent, canActivate: [AuthGuard] },
          { path: 'roles-management', component: RolesManagementComponent, canActivate: [AuthGuard] },
          { path: 'users-management', component: RolesPerUserComponent, canActivate: [AuthGuard] },
          { path: 'downloads-monitoring', component: FileDownloadSchedulerComponent, canActivate: [AuthGuard] }
        ]
      },
    ]
  },
  { path: 'login', component: LoginComponent },
  { path: '**', redirectTo: 'pages', pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class FeaturesRoutingModule {
}
