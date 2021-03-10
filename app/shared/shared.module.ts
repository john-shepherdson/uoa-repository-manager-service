import { TranslateModule } from '@ngx-translate/core';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { ValidationMessageComponent } from './utils/components/validation-message/validation-message.component';
import { HourMinutesSecsPipe } from './pipes/hour-minutes-secs.pipe';

@NgModule({
  declarations: [ValidationMessageComponent, HourMinutesSecsPipe],
  imports: [
    CommonModule,
    HttpClientModule
  ],
  exports: [
    TranslateModule,
    ValidationMessageComponent,
    HourMinutesSecsPipe
  ]
})

export class SharedModule {
}
