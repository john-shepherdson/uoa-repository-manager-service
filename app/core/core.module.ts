import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SharedModule } from 'primeng/api';
import { PrimengSharedModule } from './../shared/primeng-shared/primeng-shared.module';
import { ErrorHandlingModule } from './error-handling/error-handling.module';

import { HeaderComponent } from './header/header.component';
import { MainPageComponent } from './main-page/main-page.component';

@NgModule({
  declarations: [HeaderComponent, MainPageComponent],
  imports: [
    CommonModule,
    FormsModule,
    PrimengSharedModule,
    SharedModule,
    ErrorHandlingModule
  ],
  exports: [
    HeaderComponent,
    MainPageComponent
  ]
})
export class CoreModule { }
